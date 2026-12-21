import type { GameApplication } from "@/game/create-game-application.ts";
import type { RuntimeOwnership } from "./runtime-ownership";

const LOCK_NAME = "glodvaka:primary-runtime";
const TAKEOVER_REQUESTED = "TAKEOVER_REQUESTED";
const TAKEOVER_TIMEOUT_MS = 10_000;

interface Dependencies {
  readonly locks: LockManager;
  readonly channel: BroadcastChannel;
  readonly createRuntime: () => GameApplication;
}

export function createRuntimeCoordinator({
  locks,
  channel,
  createRuntime,
}: Dependencies) {
  let ownership: RuntimeOwnership = {
    status: "checking",
  };

  let requestPending = false;
  let relinquish: (() => Promise<void>) | undefined;

  const listeners = new Set<() => void>();

  function getSnapshot(): RuntimeOwnership {
    return ownership;
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  }

  function updateOwnership(next: RuntimeOwnership): void {
    ownership = next;
    listeners.forEach((listener) => {
      listener();
    });
  }

  async function holdRuntime(): Promise<void> {
    const runtime = createRuntime();

    await new Promise<void>((release) => {
      let releasing = false;

      relinquish = async () => {
        if (releasing) return;

        releasing = true;

        updateOwnership({ status: "releasing" });

        try {
          await runtime.prepareHandover();

          release();
        } catch {
          releasing = false;

          updateOwnership({
            status: "active",
            runtime,
            error: "Unable to transfer the game safely.",
          });
        }
      };

      updateOwnership({
        status: "active",
        runtime,
      });
    });

    relinquish = undefined;
  }

  async function acquire(takeover: boolean): Promise<void> {
    if (requestPending || relinquish) return;

    requestPending = true;

    updateOwnership({
      status: takeover ? "acquiring" : "checking",
    });

    const controller = new AbortController();

    const timeout = takeover
      ? window.setTimeout(() => controller.abort(), TAKEOVER_TIMEOUT_MS)
      : undefined;

    try {
      const options: LockOptions = takeover
        ? { signal: controller.signal }
        : { ifAvailable: true };

      const request = locks.request(LOCK_NAME, options, async (lock) => {
        window.clearTimeout(timeout);

        if (!lock) return;

        await holdRuntime();
      });

      if (takeover) {
        channel.postMessage(TAKEOVER_REQUESTED);
      }

      await request;

      updateOwnership({ status: "blocked" });
    } catch (error) {
      if (controller.signal.aborted) {
        updateOwnership({
          status: "blocked",
          error: "Unable to switch tabs. Please try again.",
        });
      } else {
        updateOwnership({
          status: "error",
          error:
            error instanceof Error
              ? error.message
              : "Unable to acquire the game runtime.",
        });
      }
    } finally {
      window.clearTimeout(timeout);
      requestPending = false;
    }
  }

  channel.addEventListener("message", (event) => {
    if (event.data === TAKEOVER_REQUESTED) {
      void relinquish?.();
    }
  });

  return {
    getSnapshot,
    subscribe,
    initialize: () => acquire(false),
    playHere: () => acquire(true),
  };
}

export type RuntimeCoordinator = ReturnType<typeof createRuntimeCoordinator>;
