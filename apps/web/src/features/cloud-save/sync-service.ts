import type { GameSave } from "@glodvaka/domain";
import type { IndexedDbSaveRepository } from "@/game/persistence/indexed-db-save-repository";
import {
  createLocalSaveRecord,
  type LocalSaveRecord,
} from "@/game/persistence/local-save-record";
import type { CloudSaveApi } from "./cloud-save-api";
import { CloudSaveApiError } from "./cloud-save-api-error";
import type {
  CloudBackup,
  CloudSave,
  CloudSaveUpdate,
  ConflictChoice,
} from "./cloud-save-types";
import type { DeviceIdentity } from "./device-identity";
import {
  determineSyncDecision,
  isDownloadDecision,
  type SyncDecision,
} from "./sync-decision";

interface Dependencies {
  readonly repository: Pick<
    IndexedDbSaveRepository,
    "loadRecord" | "acknowledgeSync" | "replace"
  >;

  readonly getCurrentUid: () => string | null;
  readonly createApi: (uid: string) => CloudSaveApi;
  readonly getDevice: () => DeviceIdentity;
  readonly flushLocalSave: () => Promise<void>;
  readonly createInitialGame: () => GameSave;
  readonly validateCloudSave: (cloud: CloudSave) => GameSave;
}

export interface SyncInspection {
  readonly uid: string;
  readonly local: LocalSaveRecord | null;
  readonly decision: SyncDecision;
  readonly cloud: CloudSave | null;
}

export function createSyncService(dependencies: Dependencies) {
  let pending = false;

  function requireUid(): string {
    const uid = dependencies.getCurrentUid();

    if (!uid) {
      throw new Error("No authenticated account.");
    }

    return uid;
  }

  function assertIdentity(uid: string): void {
    if (dependencies.getCurrentUid() !== uid) {
      throw new Error("Authenticated account changed.");
    }
  }

  async function inspect(
    signal = AbortSignal.timeout(10_000),
  ): Promise<SyncInspection> {
    const uid = requireUid();
    const api = dependencies.createApi(uid);

    const cloud = await api.retrieve(signal);

    signal.throwIfAborted();
    assertIdentity(uid);

    const local = await dependencies.repository.loadRecord();

    signal.throwIfAborted();
    assertIdentity(uid);

    return {
      uid,
      local,
      decision: determineSyncDecision(uid, local, cloud),
      cloud,
    };
  }

  async function upload(allowInitialAssociation = false): Promise<void> {
    if (pending) {
      throw new Error("Synchronization already in progress.");
    }

    pending = true;

    try {
      const uid = requireUid();
      const api = dependencies.createApi(uid);

      // Ensure the latest runtime snapshot is persisted.
      await dependencies.flushLocalSave();

      assertIdentity(uid);

      const snapshot = await dependencies.repository.loadRecord();

      if (!snapshot) {
        throw new Error("No local save available.");
      }

      const cloud = await api.retrieve(AbortSignal.timeout(10_000));

      assertIdentity(uid);

      const decision = determineSyncDecision(uid, snapshot, cloud);

      if (decision === "up-to-date") {
        return;
      }

      if (
        decision !== "upload" &&
        !(decision === "initial-upload" && allowInitialAssociation)
      ) {
        throw new Error(`Upload is not permitted: ${decision}`);
      }

      const device = dependencies.getDevice();

      const result = await api.synchronize(
        {
          saveId: snapshot.sync?.saveId ?? null,
          baseRevision: snapshot.sync?.revision ?? null,

          schemaVersion: snapshot.game.schemaVersion,

          deviceId: device.id,
          deviceName: device.name,

          save: snapshot.game,
        },
        AbortSignal.timeout(15_000),
      );

      assertIdentity(uid);

      await dependencies.repository.acknowledgeSync(
        snapshot,
        {
          ownerUid: uid,
          saveId: result.saveId,
          revision: result.revision,
          syncedGeneration: snapshot.generation,
          lastSyncedAt: result.updatedAt,
        },
        () => assertIdentity(uid),
      );
    } finally {
      pending = false;
    }
  }

  async function download(inspection: SyncInspection): Promise<SyncInspection> {
    if (pending) {
      throw new Error("Synchronization already in progress.");
    }

    pending = true;

    try {
      const { uid, local, cloud } = inspection;

      assertIdentity(uid);

      const decision = determineSyncDecision(uid, local, cloud);

      if (!cloud || !isDownloadDecision(decision)) {
        throw new Error(`Download is not permitted: ${decision}`);
      }

      return await install(uid, local, cloud);
    } finally {
      pending = false;
    }
  }

  // Never send the discarded progression to the authenticated account.
  // If the account is empty, only a newly generated game may be published.
  async function switchAccount(uid: string): Promise<SyncInspection> {
    if (pending) throw new Error("Synchronization already in progress.");
    pending = true;

    try {
      assertIdentity(uid);
      const inspection = await inspect();
      assertIdentity(uid);

      if (
        inspection.uid !== uid ||
        inspection.decision !== "account-mismatch" ||
        !inspection.local
      ) {
        throw new Error(
          "Account progression changed. Check cloud progression again.",
        );
      }

      const cloud = inspection.cloud ?? (await createAccountSave(uid));

      return await install(uid, inspection.local, cloud);
    } finally {
      pending = false;
    }
  }

  async function createAccountSave(uid: string): Promise<CloudSave> {
    assertIdentity(uid);
    const api = dependencies.createApi(uid);
    const game = dependencies.createInitialGame();
    const device = dependencies.getDevice();

    assertIdentity(uid);

    try {
      // Null identifiers mean create-only; an existing cloud save cannot
      // be overwritten by this request.
      const metadata = await api.synchronize(
        {
          saveId: null,
          baseRevision: null,
          schemaVersion: game.schemaVersion,
          deviceId: device.id,
          deviceName: device.name,
          save: game,
        },
        AbortSignal.timeout(15_000),
      );
      assertIdentity(uid);

      return { ...metadata, save: game };
    } catch (error) {
      // Another device may have initialized this account in the meantime.
      // Retrieve its progression instead of replacing it.
      if (!(error instanceof CloudSaveApiError) || error.status !== 409) {
        throw error;
      }

      assertIdentity(uid);
      const cloud = await api.retrieve(AbortSignal.timeout(10_000));
      assertIdentity(uid);
      if (!cloud) throw error;

      return cloud;
    }
  }

  async function install(
    uid: string,
    local: LocalSaveRecord | null,
    cloud: CloudSave,
  ): Promise<SyncInspection> {
    const game = dependencies.validateCloudSave(cloud);
    const record = createLocalSaveRecord(game);
    const replacement: LocalSaveRecord = {
      ...record,
      // A reconciled snapshot must remain dirty until uploaded.
      generation: game === cloud.save ? 1 : 2,
      sync: {
        ownerUid: uid,
        saveId: cloud.saveId,
        revision: cloud.revision,
        syncedGeneration: 1,
        lastSyncedAt: cloud.updatedAt,
      },
    };

    assertIdentity(uid);

    await dependencies.repository.replace(local, replacement, () =>
      assertIdentity(uid),
    );

    return {
      uid,
      local: replacement,
      cloud,
      decision: determineSyncDecision(uid, replacement, cloud),
    };
  }

  function requireReviewedSave(
    reviewed: SyncInspection,
    current: SyncInspection,
  ): { local: LocalSaveRecord; cloud: CloudSave } {
    const { local, cloud } = current;
    if (
      !reviewed.local ||
      !reviewed.cloud ||
      !local ||
      !cloud ||
      reviewed.uid !== current.uid ||
      reviewed.local.lineageId !== local.lineageId ||
      reviewed.local.game.id !== local.game.id ||
      reviewed.cloud.saveId !== cloud.saveId ||
      reviewed.cloud.revision !== cloud.revision ||
      current.decision === "account-mismatch"
    ) {
      throw new Error("Progression changed. Review the saves again.");
    }
    return { local, cloud };
  }

  function recoveryUpdate(
    local: LocalSaveRecord,
    cloud: CloudSave,
  ): CloudSaveUpdate {
    const device = dependencies.getDevice();
    return {
      saveId: cloud.saveId,
      baseRevision: cloud.revision,
      schemaVersion: local.game.schemaVersion,
      deviceId: device.id,
      deviceName: device.name,
      save: local.game,
    };
  }

  async function resolve(
    reviewed: SyncInspection,
    choice: ConflictChoice,
  ): Promise<SyncInspection> {
    if (pending) throw new Error("Synchronization already in progress.");
    pending = true;
    try {
      const current = await inspect();
      const { local, cloud } = requireReviewedSave(reviewed, current);
      if (current.decision !== "conflict") {
        throw new Error("A conflict is no longer present.");
      }
      if (choice === "cloud") dependencies.validateCloudSave(cloud);
      assertIdentity(current.uid);
      const selected = await dependencies
        .createApi(current.uid)
        .resolve(
          choice,
          recoveryUpdate(local, cloud),
          AbortSignal.timeout(15_000),
        );
      return await install(current.uid, local, selected);
    } finally {
      pending = false;
    }
  }

  async function listBackups(beforeId?: number) {
    const uid = requireUid();
    const result = await dependencies
      .createApi(uid)
      .listBackups(beforeId, AbortSignal.timeout(10_000));
    assertIdentity(uid);
    return result;
  }

  async function retrieveBackup(id: number): Promise<CloudBackup> {
    const uid = requireUid();
    const backup = await dependencies
      .createApi(uid)
      .retrieveBackup(id, AbortSignal.timeout(10_000));
    assertIdentity(uid);
    return backup;
  }

  async function restoreBackup(
    reviewed: SyncInspection,
    backupId: number,
  ): Promise<SyncInspection> {
    if (pending) throw new Error("Synchronization already in progress.");
    pending = true;
    try {
      const current = await inspect();
      const { local, cloud } = requireReviewedSave(reviewed, current);
      const api = dependencies.createApi(current.uid);
      const backup = await api.retrieveBackup(
        backupId,
        AbortSignal.timeout(10_000),
      );
      if (backup.saveId !== cloud.saveId)
        throw new Error("Backup belongs to another save.");
      // Validate before asking the backend to overwrite anything.
      dependencies.validateCloudSave({
        ...cloud,
        schemaVersion: backup.schemaVersion,
        save: backup.save,
      });
      assertIdentity(current.uid);
      const selected = await api.restoreBackup(
        backupId,
        recoveryUpdate(local, cloud),
        AbortSignal.timeout(15_000),
      );
      return await install(current.uid, local, selected);
    } finally {
      pending = false;
    }
  }

  return {
    inspect,
    upload,
    download,
    switchAccount,
    resolve,
    listBackups,
    retrieveBackup,
    restoreBackup,
  };
}

export type SyncService = ReturnType<typeof createSyncService>;
