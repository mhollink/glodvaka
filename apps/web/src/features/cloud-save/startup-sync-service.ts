import { withTimeout } from "@/shared/utils/with-timeout";
import type { CloudSave } from "./cloud-save-types";
import { determineStartupSyncDecision } from "./startup-sync-decision";
import type { SyncState } from "./sync-store";

interface Identity {
  readonly uid: string;
  readonly emailVerified: boolean;
}

interface Dependencies {
  readonly restoreAuthentication: () => Promise<Identity | null>;
  readonly getCurrentUid: () => string | null;
  readonly loadLocalSave: () => Promise<unknown>;
  readonly retrieveCloudSave: (
    uid: string,
    signal: AbortSignal,
  ) => Promise<CloudSave | null>;
  readonly setStatus: (state: Partial<SyncState>) => void;
}

export function createStartupSyncService(dependencies: Dependencies) {
  async function initialize(): Promise<void> {
    dependencies.setStatus({
      status: "checking",
      error: null,
      lastSyncedAt: null,
    });

    try {
      const result = await withTimeout(async (signal) => {
        const user = await dependencies.restoreAuthentication();

        if (!user || !user.emailVerified) {
          return { status: "signed-out" } as const;
        }

        if (signal.aborted) {
          throw new Error("Startup check cancelled.");
        }

        const local = await dependencies.loadLocalSave();

        const cloud = await dependencies.retrieveCloudSave(user.uid, signal);

        if (dependencies.getCurrentUid() !== user.uid) {
          throw new Error("Authenticated account changed.");
        }

        return {
          status: determineStartupSyncDecision(
            local !== undefined && local !== null,
            cloud !== null,
          ),
        };
      }, 5000);

      dependencies.setStatus({
        status: result.status,
      });
    } catch {
      dependencies.setStatus({
        status: "error",
        error: "Cloud saves could not be checked. Continuing locally.",
      });
    }
  }

  return { initialize };
}
