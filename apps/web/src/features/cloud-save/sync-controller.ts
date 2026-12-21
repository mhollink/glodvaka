import type { ConflictChoice } from "./cloud-save-types";
import { CloudSaveApiError } from "./cloud-save-api-error";
import { isDownloadDecision } from "./sync-decision";
import type { SyncInspection, SyncService } from "./sync-service";
import { toSyncState } from "./sync-state";
import { syncStore } from "./sync-store";

interface Dependencies {
  readonly service: SyncService;
  readonly flushLocalSave: () => Promise<void>;
  readonly reloadFromSave: (
    replaceSave: () => Promise<boolean>,
  ) => Promise<boolean>;
}

export function createSyncController(dependencies: Dependencies) {
  const { service } = dependencies;
  let running = false;

  async function execute(operation: () => Promise<void>): Promise<void> {
    if (running) return;

    running = true;

    try {
      syncStore.setState({
        error: null,
        decision: null,
      });

      await operation();
    } catch (error) {
      if (error instanceof CloudSaveApiError && error.status === 409) {
        syncStore.setState({
          status: "conflict",
          decision: "conflict",
          error: "Cloud progression has changed.",
        });
      } else {
        syncStore.setState({
          status: "error",
          error: "Unable to synchronize your progression.",
        });
      }
    } finally {
      running = false;
    }
  }

  async function refreshStatus(): Promise<void> {
    const result = await service.inspect();

    syncStore.setState(toSyncState(result));
  }

  async function review(): Promise<SyncInspection | undefined> {
    let reviewed: SyncInspection | undefined;
    await execute(async () => {
      syncStore.setState({ status: "checking" });
      await dependencies.flushLocalSave();
      reviewed = await service.inspect();
      syncStore.setState(toSyncState(reviewed));
    });
    return reviewed;
  }

  async function recover(operation: () => Promise<SyncInspection>): Promise<void> {
    await execute(async () => {
      syncStore.setState({ status: "syncing" });
      let result: SyncInspection | undefined;
      const replaced = await dependencies.reloadFromSave(async () => {
        result = await operation();
        return true;
      });

      if (replaced && result) {
        syncStore.setState(toSyncState(result));
        await refreshStatus();
      }
    });
  }

  return {
    review,
    resolve: (reviewed: SyncInspection, choice: ConflictChoice) =>
      recover(() => service.resolve(reviewed, choice)),
    listBackups: service.listBackups,
    retrieveBackup: service.retrieveBackup,
    restoreBackup: (reviewed: SyncInspection, backupId: number) =>
      recover(() => service.restoreBackup(reviewed, backupId)),
    inspect: () =>
      execute(async () => {
        syncStore.setState({ status: "checking" });
        await dependencies.flushLocalSave();
        await refreshStatus();
      }),

    upload: (initial = false) =>
      execute(async () => {
        syncStore.setState({ status: "syncing" });
        await service.upload(initial);
        await dependencies.flushLocalSave();
        await refreshStatus();
      }),

    download: () =>
      execute(async () => {
        syncStore.setState({ status: "syncing" });

        let downloaded: SyncInspection | undefined;

        const replaced = await dependencies.reloadFromSave(async () => {
          const inspection = await service.inspect();

          if (!isDownloadDecision(inspection.decision)) {
            syncStore.setState(toSyncState(inspection));
            return false;
          }

          downloaded = await service.download(inspection);
          return true;
        });

        if (replaced && downloaded) {
          syncStore.setState(toSyncState(downloaded));
          await refreshStatus();
        }
      }),
  };
}

export type SyncController = ReturnType<typeof createSyncController>;
