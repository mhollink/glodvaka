import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { PatreonApi } from "./patreon-api";
import { getPatreonErrorMessage } from "./patreon-api-error";
import type { PatreonConnectionStatus } from "./patreon-types";

type LookupStatus = Exclude<PatreonConnectionStatus, "offline">;
type Operation = "connecting" | "disconnecting";

interface Lookup {
  readonly status: LookupStatus;
  readonly error: string | null;
}

function subscribeToConnectivity(notify: () => void) {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);

  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
}

function isOnline() {
  return navigator.onLine;
}

export function usePatreonConnection(api: PatreonApi) {
  const online = useSyncExternalStore(subscribeToConnectivity, isOnline);
  const [lookup, setLookup] = useState<Lookup>({
    status: "loading",
    error: null,
  });
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState<Operation | null>(null);
  const [operationError, setOperationError] = useState<string | null>(null);
  const mutation = useRef<AbortController | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: revision explicitly triggers revalidation.
  useEffect(() => {
    setLookup({ status: "loading", error: null });
    if (!online) return;

    const controller = new AbortController();
    const { signal } = controller;

    void api.retrieve(signal).then(
      (connection) => {
        if (!signal.aborted) {
          setLookup({
            status: connection.connected ? "connected" : "disconnected",
            error: null,
          });
        }
      },
      (error: unknown) => {
        if (!signal.aborted) {
          setLookup({
            status: "unavailable",
            error: getPatreonErrorMessage(error),
          });
        }
      },
    );

    return () => controller.abort();
  }, [api, online, revision]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: changing API instances cancels account-specific mutations.
  useEffect(() => {
    setBusy(null);
    setOperationError(null);

    return () => {
      mutation.current?.abort();
      mutation.current = null;
    };
  }, [api]);

  useEffect(() => {
    function refreshOnReturn() {
      if (!mutation.current && navigator.onLine) {
        setLookup({ status: "loading", error: null });
        setRevision((value) => value + 1);
      }
    }

    // Returning via browser history / BFCache must not restore stale status.
    window.addEventListener("focus", refreshOnReturn);
    window.addEventListener("pageshow", refreshOnReturn);

    return () => {
      window.removeEventListener("focus", refreshOnReturn);
      window.removeEventListener("pageshow", refreshOnReturn);
    };
  }, []);

  const status: PatreonConnectionStatus = online ? lookup.status : "offline";

  function refresh() {
    if (!online || mutation.current) return;

    setOperationError(null);
    setLookup({ status: "loading", error: null });
    setRevision((value) => value + 1);
  }

  async function execute(
    kind: Operation,
    operation: (signal: AbortSignal) => Promise<void>,
  ) {
    if (!online || mutation.current) return;

    const controller = new AbortController();
    mutation.current = controller;
    setBusy(kind);
    setOperationError(null);

    let completed = false;

    try {
      await operation(controller.signal);
      completed = true;
    } catch (error) {
      if (!controller.signal.aborted) {
        setOperationError(getPatreonErrorMessage(error));
      }
    } finally {
      if (mutation.current === controller) {
        mutation.current = null;
        setBusy(null);

        // A failed mutation may have succeeded on the server. Re-read the
        // actual state rather than treating an HTTP/network error as a link.
        if (
          !controller.signal.aborted &&
          (!completed || kind === "disconnecting")
        ) {
          setLookup({ status: "loading", error: null });
          setRevision((value) => value + 1);
        }
      }
    }
  }

  async function connect(
    navigate: (url: string, signal: AbortSignal) => Promise<void>,
  ) {
    if (status !== "disconnected") return;

    await execute("connecting", async (signal) => {
      const authorization = await api.connect(signal);
      signal.throwIfAborted();
      await navigate(authorization.authorizationUrl, signal);
    });
  }

  async function disconnect() {
    if (status !== "connected") return;

    await execute("disconnecting", (signal) => api.disconnect(signal));
  }

  return {
    status,
    busy,
    error: operationError ?? (online ? lookup.error : null),
    refresh,
    connect,
    disconnect,
  };
}
