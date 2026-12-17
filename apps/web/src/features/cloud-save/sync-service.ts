import type { IndexedDbSaveRepository } from "@/game/persistence/indexed-db-save-repository";
import type { CloudSaveApi } from "./cloud-save-api";
import type { CloudSave } from "./cloud-save-types";
import type { DeviceIdentity } from "./device-identity";
import {
    determineSyncDecision,
    type SyncDecision,
} from "./sync-decision";

interface Dependencies {
    readonly repository: Pick<
        IndexedDbSaveRepository,
        "loadRecord" | "acknowledgeSync"
    >;

    readonly getCurrentUid: () => string | null;
    readonly createApi: (uid: string) => CloudSaveApi;
    readonly getDevice: () => DeviceIdentity;
    readonly flushLocalSave: () => Promise<void>;
}

export interface SyncInspection {
    readonly decision: SyncDecision;
    readonly cloud: CloudSave | null;
}

export function createSyncService(
    dependencies: Dependencies,
) {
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

    async function inspect(): Promise<SyncInspection> {
        const uid = requireUid();
        const api = dependencies.createApi(uid);

        const cloud = await api.retrieve(
            AbortSignal.timeout(10_000),
        );

        assertIdentity(uid);

        const local =
            await dependencies.repository.loadRecord();

        assertIdentity(uid);

        return {
            decision: determineSyncDecision(uid, local, cloud),
            cloud,
        };
    }

    async function upload(
        allowInitialAssociation = false,
    ): Promise<void> {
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

            const snapshot =
                await dependencies.repository.loadRecord();

            if (!snapshot) {
                throw new Error("No local save available.");
            }

            const cloud = await api.retrieve(
                AbortSignal.timeout(10_000),
            );

            assertIdentity(uid);

            const decision = determineSyncDecision(
                uid,
                snapshot,
                cloud,
            );

            if (decision === "up-to-date") {
                return;
            }

            if (
                decision !== "upload" &&
                !(
                    decision === "initial-upload" &&
                    allowInitialAssociation
                )
            ) {
                throw new Error(
                    `Upload is not permitted: ${decision}`,
                );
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
            );
        } finally {
            pending = false;
        }
    }

    return {
        inspect,
        upload,
    };
}

export type SyncService =
    ReturnType<typeof createSyncService>;