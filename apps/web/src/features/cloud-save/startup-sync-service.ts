import { withTimeout } from "@/shared/utils/with-timeout";
import { isDownloadDecision } from "./sync-decision";
import type { SyncService } from "./sync-service";
import { toSyncState } from "./sync-state";
import type { SyncState } from "./sync-store";

interface Dependencies {
  readonly restoreAuthentication: () => Promise<void>;
  readonly getCurrentUid: () => string | null;
  readonly prepareLocalSave: () => Promise<void>;
  readonly service: Pick<SyncService, "inspect" | "download">;
  readonly setStatus: (state: Partial<SyncState>) => void;
}

export function createStartupSyncService(dependencies: Dependencies) {
  async function initialize(): Promise<void> {
    dependencies.setStatus({
      status: "checking",
      decision: null,
      error: null,
      lastSyncedAt: null,
    });

    try {
      await dependencies.prepareLocalSave();

      // Only time out read-only work: never race an IndexedDB replacement.
      const inspection = await withTimeout(async (signal) => {
        await dependencies.restoreAuthentication();

        signal.throwIfAborted();

        if (!dependencies.getCurrentUid()) {
          return null;
        }

        return dependencies.service.inspect(signal);
      }, 5000);

      if (!inspection) {
        dependencies.setStatus({ status: "signed-out" });
        return;
      }

      if (isDownloadDecision(inspection.decision)) {
        dependencies.setStatus({ status: "syncing" });

        const downloaded = await dependencies.service.download(inspection);

        dependencies.setStatus(toSyncState(downloaded));
        return;
      }

      dependencies.setStatus(toSyncState(inspection));
    } catch {
      dependencies.setStatus({
        status: "error",
        error: "Cloud saves could not be checked. Continuing locally.",
      });
    }
  }

  return { initialize };
}
