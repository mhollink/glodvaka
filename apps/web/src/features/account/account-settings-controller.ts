import type { PatreonApi } from "@/features/patreon/patreon-api";
import { getPatreonErrorMessage } from "@/features/patreon/patreon-api-error";
import type { PatreonConnectionStatus } from "@/features/patreon/patreon-types";
import { type AccountApi, getAccountLookupErrorMessage } from "./account-api";
import type { AccountLookup } from "./account-types";

type Operation = "connecting" | "disconnecting";

interface State {
  readonly lookup: AccountLookup;
  readonly busy: Operation | null;
  readonly operationError: string | null;
}

interface RefreshOptions {
  readonly showLoading?: boolean;
  readonly clearOperationError?: boolean;
}

const initialState: State = {
  lookup: { status: "loading" },
  busy: null,
  operationError: null,
};

export function getPatreonConnectionStatus(
  lookup: AccountLookup,
): PatreonConnectionStatus {
  return lookup.status === "ready"
    ? lookup.account.patreon.connected
      ? "connected"
      : "disconnected"
    : lookup.status;
}

export function createAccountSettingsController(
  accountApi: AccountApi,
  patreonApi: PatreonApi,
) {
  let state = initialState;
  let active = false;
  let online = false;
  let lookupRequest: AbortController | null = null;
  let mutation: AbortController | null = null;
  const listeners = new Set<() => void>();

  function publish(patch: Partial<State>) {
    state = { ...state, ...patch };
    for (const listener of listeners) listener();
  }

  function cancelLookup() {
    lookupRequest?.abort();
    lookupRequest = null;
  }

  async function refresh(options: RefreshOptions = {}) {
    if (!active || !online || lookupRequest || mutation) return;

    const controller = new AbortController();
    lookupRequest = controller;
    if (options.showLoading || options.clearOperationError) {
      publish({
        lookup: options.showLoading ? { status: "loading" } : state.lookup,
        operationError: options.clearOperationError
          ? null
          : state.operationError,
      });
    }

    try {
      const account = await accountApi.retrieve(controller.signal);
      if (lookupRequest === controller && !controller.signal.aborted) {
        publish({ lookup: { status: "ready", account } });
      }
    } catch (error) {
      if (lookupRequest === controller && !controller.signal.aborted) {
        publish({
          lookup: {
            status: "unavailable",
            error: getAccountLookupErrorMessage(error),
          },
        });
      }
    } finally {
      if (lookupRequest === controller) lookupRequest = null;
    }
  }

  function setOnline(value: boolean) {
    if (!active) return;

    if (!value) {
      online = false;
      cancelLookup();
      publish({ lookup: { status: "offline" } });
      return;
    }

    if (online) return;
    online = true;
    return refresh({ showLoading: true });
  }

  function start(value: boolean) {
    if (active) return;
    active = true;
    online = false;
    return setOnline(value);
  }

  function stop() {
    active = false;
    online = false;
    cancelLookup();
    mutation?.abort();
    mutation = null;
    publish(initialState);
  }

  async function execute(
    kind: Operation,
    operation: (signal: AbortSignal) => Promise<void>,
  ) {
    if (!active || !online || mutation) return;

    // A read that started before the mutation cannot be used after it.
    cancelLookup();
    const controller = new AbortController();
    mutation = controller;
    publish({ busy: kind, operationError: null });
    let completed = false;

    try {
      await operation(controller.signal);
      completed = true;
    } catch (error) {
      if (mutation === controller && !controller.signal.aborted) {
        publish({ operationError: getPatreonErrorMessage(error) });
      }
    } finally {
      if (mutation === controller) {
        mutation = null;
        publish({ busy: null });

        // A failed request may nevertheless have changed server state.
        // Re-read both connection and membership; a complimentary grant
        // may remain active after disconnecting Patreon.
        if (
          !controller.signal.aborted &&
          (!completed || kind === "disconnecting")
        ) {
          await refresh({ showLoading: true });
        }
      }
    }
  }

  async function connect(
    navigate: (url: string, signal: AbortSignal) => Promise<void>,
  ) {
    if (getPatreonConnectionStatus(state.lookup) !== "disconnected") return;

    await execute("connecting", async (signal) => {
      const authorization = await patreonApi.connect(signal);
      signal.throwIfAborted();
      await navigate(authorization.authorizationUrl, signal);
    });
  }

  async function disconnect() {
    if (getPatreonConnectionStatus(state.lookup) !== "connected") return;

    await execute("disconnecting", (signal) => patreonApi.disconnect(signal));
  }

  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    start,
    stop,
    setOnline,
    refresh,
    connect,
    disconnect,
  };
}
