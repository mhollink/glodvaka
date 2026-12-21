import { CloudSaveApiError } from "./cloud-save-api-error";
import type { ConflictChoice } from "./cloud-save-types";
import { isDownloadDecision } from "./sync-decision";
import type { SyncInspection, SyncService } from "./sync-service";
import { toSyncState } from "./sync-state";
import { type SyncState, syncStore } from "./sync-store";

interface Dependencies {
  readonly service: SyncService;
  readonly getCurrentUid: () => string | null;
  readonly isOnline: () => boolean;
  readonly flushLocalSave: () => Promise<void>;
  readonly reloadFromSave: (
    replaceSave: () => Promise<boolean>,
  ) => Promise<boolean>;
}

export function createSyncController(dependencies: Dependencies) {
  const { service } = dependencies;
  let running = false;
  let operationUid: string | null = null;
  let queuedUid: string | null = null;

  function publish(state: Partial<SyncState>): void {
    if (operationUid === dependencies.getCurrentUid()) {
      syncStore.setState(state);
    }
  }

  function assertOperationIdentity(): void {
    if (!operationUid || operationUid !== dependencies.getCurrentUid()) {
      throw new Error("Authenticated account changed.");
    }
  }

  function accountChanged(uid: string | null): void {
    queuedUid = null;
    syncStore.setState({
      status: uid ? "idle" : "signed-out",
      decision: null,
      error: null,
      lastSyncedAt: null,
    });
  }

  async function execute(operation: () => Promise<void>): Promise<void> {
    if (running) return;

    running = true;
    operationUid = dependencies.getCurrentUid();

    try {
      publish({
        error: null,
      });

      if (!operationUid) {
        publish({ status: "signed-out", decision: null, lastSyncedAt: null });
        return;
      }

      if (!dependencies.isOnline()) {
        publish({ status: "offline" });
        return;
      }

      await operation();
    } catch (error) {
      if (error instanceof CloudSaveApiError && error.status === 409) {
        publish({
          status: "conflict",
          decision: "conflict",
          error: "Cloud progression has changed.",
        });
      } else if (!dependencies.isOnline()) {
        publish({ status: "offline" });
      } else {
        publish({
          status: "error",
          decision: null,
          error: "Unable to synchronize your progression.",
        });
      }
    } finally {
      running = false;
      operationUid = null;
      const next = queuedUid;
      queuedUid = null;
      if (next && next === dependencies.getCurrentUid()) {
        void automatic(next);
      }
    }
  }

  async function refreshStatus(): Promise<SyncInspection> {
    assertOperationIdentity();
    const result = await service.inspect();

    publish(toSyncState(result));
    return result;
  }

  async function review(): Promise<SyncInspection | undefined> {
    let reviewed: SyncInspection | undefined;
    await execute(async () => {
      publish({ status: "checking" });
      await dependencies.flushLocalSave();
      assertOperationIdentity();
      reviewed = await service.inspect();
      publish(toSyncState(reviewed));
    });
    return reviewed;
  }

  async function recover(
    operation: () => Promise<SyncInspection>,
  ): Promise<void> {
    await execute(async () => {
      publish({ status: "syncing" });
      let result: SyncInspection | undefined;
      const replaced = await dependencies.reloadFromSave(async () => {
        assertOperationIdentity();
        result = await operation();
        return true;
      });

      if (replaced && result) {
        publish(toSyncState(result));
        await refreshStatus();
      }
    });
  }

  async function downloadLatest(): Promise<void> {
    publish({ status: "syncing" });

    let downloaded: SyncInspection | undefined;

    const replaced = await dependencies.reloadFromSave(async () => {
      assertOperationIdentity();
      const inspection = await service.inspect();

      if (!isDownloadDecision(inspection.decision)) {
        publish(toSyncState(inspection));
        return false;
      }

      downloaded = await service.download(inspection);
      return true;
    });

    if (replaced && downloaded) {
      publish(toSyncState(downloaded));
      await refreshStatus();
    }
  }

  async function automatic(uid: string): Promise<void> {
    if (uid !== dependencies.getCurrentUid()) return;
    if (running) {
      // Only retain an account-change request; periodic events coalesce.
      if (operationUid !== uid) queuedUid = uid;
      return;
    }

    await execute(async () => {
      publish({ status: "checking" });
      await dependencies.flushLocalSave();

      const inspection = await refreshStatus();
      if (inspection.uid !== uid || uid !== dependencies.getCurrentUid())
        return;

      if (inspection.decision === "upload") {
        publish({ status: "syncing" });
        await service.upload();
        await refreshStatus();
      } else if (isDownloadDecision(inspection.decision)) {
        await downloadLatest();
      }
      // Initial association, conflicts and account mismatches require consent.
    });
  }

  return {
    accountChanged,
    markOffline: (uid: string) => {
      if (uid === dependencies.getCurrentUid()) {
        syncStore.setState({ status: "offline" });
      }
    },
    automatic,
    review,
    switchAccount: (uid: string) => recover(() => service.switchAccount(uid)),
    resolve: (reviewed: SyncInspection, choice: ConflictChoice) =>
      recover(() => service.resolve(reviewed, choice)),
    listBackups: service.listBackups,
    retrieveBackup: service.retrieveBackup,
    restoreBackup: (reviewed: SyncInspection, backupId: number) =>
      recover(() => service.restoreBackup(reviewed, backupId)),
    inspect: () =>
      execute(async () => {
        publish({ status: "checking" });
        await dependencies.flushLocalSave();
        await refreshStatus();
      }),

    upload: (initial = false) =>
      execute(async () => {
        publish({ status: "syncing" });
        assertOperationIdentity();
        await service.upload(initial);
        await dependencies.flushLocalSave();
        await refreshStatus();
      }),

    download: () => execute(downloadLatest),
  };
}

export type SyncController = ReturnType<typeof createSyncController>;
