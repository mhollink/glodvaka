import { CloudSaveApiError } from "./cloud-save-api-error";
import type { SyncService } from "./sync-service";
import { syncStore } from "./sync-store";

export function createSyncController(
    service: SyncService,
) {
    let running = false;

    async function execute(
        operation: () => Promise<void>,
    ): Promise<void> {
        if (running) return;

        running = true;

        try {
            syncStore.setState({
                error: null,
                decision: null,
            });

            await operation();
        } catch (error) {
            if (
                error instanceof CloudSaveApiError &&
                error.status === 409
            ) {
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

        const status = {
            "new-game": "unlinked",
            "initial-upload": "unlinked",
            "initial-download": "cloud-available",
            "account-mismatch": "conflict",
            "cloud-missing": "conflict",
            conflict: "conflict",
            upload: "pending",
            download: "cloud-available",
            "up-to-date": "synced",
        } as const;

        syncStore.setState({
            decision: result.decision,
            status: status[result.decision],
        });
    }

    return {
        inspect: () =>
            execute(async () => {
                syncStore.setState({ status: "checking" });
                await refreshStatus();
            }),

        upload: (initial = false) =>
            execute(async () => {
                syncStore.setState({ status: "syncing" });
                await service.upload(initial);
                await refreshStatus();
            }),
    };
}

export type SyncController =
    ReturnType<typeof createSyncController>;