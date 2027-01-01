import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { PatreonApi } from "@/features/patreon/patreon-api";
import type { AccountApi } from "./account-api";
import {
  createAccountSettingsController,
  getPatreonConnectionStatus,
} from "./account-settings-controller";

export const ACCOUNT_STATUS_REFRESH_INTERVAL_MS = 60_000;

export function useAccountSettings(
  accountApi: AccountApi,
  patreonApi: PatreonApi,
) {
  const controller = useMemo(
    () => createAccountSettingsController(accountApi, patreonApi),
    [accountApi, patreonApi],
  );
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getSnapshot,
  );

  useEffect(() => {
    void controller.start(navigator.onLine);

    function connectivityChanged() {
      void controller.setOnline(navigator.onLine);
    }

    function refreshOnReturn() {
      if (navigator.onLine && document.visibilityState === "visible") {
        void controller.refresh();
      }
    }

    const interval = window.setInterval(
      refreshOnReturn,
      ACCOUNT_STATUS_REFRESH_INTERVAL_MS,
    );
    window.addEventListener("online", connectivityChanged);
    window.addEventListener("offline", connectivityChanged);
    window.addEventListener("focus", refreshOnReturn);
    window.addEventListener("pageshow", refreshOnReturn);
    document.addEventListener("visibilitychange", refreshOnReturn);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("online", connectivityChanged);
      window.removeEventListener("offline", connectivityChanged);
      window.removeEventListener("focus", refreshOnReturn);
      window.removeEventListener("pageshow", refreshOnReturn);
      document.removeEventListener("visibilitychange", refreshOnReturn);
      controller.stop();
    };
  }, [controller]);

  return {
    lookup: state.lookup,
    status: getPatreonConnectionStatus(state.lookup),
    busy: state.busy,
    error:
      state.operationError ??
      (state.lookup.status === "unavailable" ? state.lookup.error : null),
    refresh: () => {
      void controller.refresh({ showLoading: true, clearOperationError: true });
    },
    connect: controller.connect,
    disconnect: controller.disconnect,
  };
}

export type AccountSettingsState = ReturnType<typeof useAccountSettings>;
