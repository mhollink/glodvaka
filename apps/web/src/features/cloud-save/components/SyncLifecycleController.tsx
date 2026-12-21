import { useEffect } from "react";
import { useAuth } from "@/features/auth/use-auth";
import type { GameRuntime } from "@/game";
import { CLOUD_SYNC_INTERVAL_MS, createSyncLifecycle } from "../sync-lifecycle";
import { useSync } from "../use-sync";

interface Props {
  readonly runtime: GameRuntime;
}

export function SyncLifecycleController({ runtime }: Props) {
  const { user, initializing } = useAuth();
  const controller = useSync();
  const uid = user?.emailVerified ? user.uid : null;

  useEffect(() => {
    if (initializing) return;

    controller.accountChanged(uid);
    if (!uid) return;

    const lifecycle = createSyncLifecycle({
      synchronize: async () => {
        await runtime.initialize();
        if (runtime.store.getState().status === "ready") {
          await controller.automatic(uid);
        }
      },
      isVisible: () => document.visibilityState === "visible",
      // Let the controller report offline status, without contacting the API.
      isOnline: () => true,
    });

    const trigger = () => { void lifecycle.trigger(); };
    trigger();

    const timer = window.setInterval(trigger, CLOUD_SYNC_INTERVAL_MS);
    window.addEventListener("online", trigger);
    window.addEventListener("offline", trigger);
    document.addEventListener("visibilitychange", trigger);

    return () => {
      lifecycle.stop();
      window.clearInterval(timer);
      window.removeEventListener("online", trigger);
      window.removeEventListener("offline", trigger);
      document.removeEventListener("visibilitychange", trigger);
    };
  }, [controller, initializing, runtime, uid]);

  return null;
}
