import type { GameSave } from "@glodvaka/domain";
import type { IndexedDbSaveRepository } from "@/game/persistence/indexed-db-save-repository";
import {
  createLocalSaveRecord,
  type LocalSaveRecord,
} from "@/game/persistence/local-save-record";
import type { CloudSaveApi } from "./cloud-save-api";
import type { CloudSave } from "./cloud-save-types";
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

      await dependencies.repository.acknowledgeSync(snapshot, {
        ownerUid: uid,
        saveId: result.saveId,
        revision: result.revision,
        syncedGeneration: snapshot.generation,
        lastSyncedAt: result.updatedAt,
      });
    } finally {
      pending = false;
    }
  }

  async function download(
    inspection: SyncInspection,
  ): Promise<SyncInspection> {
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
    } finally {
      pending = false;
    }
  }

  return {
    inspect,
    upload,
    download,
  };
}

export type SyncService = ReturnType<typeof createSyncService>;
