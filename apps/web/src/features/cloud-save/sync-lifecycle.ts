export const CLOUD_SYNC_INTERVAL_MS = 60_000;

interface Dependencies {
  readonly synchronize: () => Promise<void>;
  readonly isVisible: () => boolean;
  readonly isOnline: () => boolean;
}

export function createSyncLifecycle(dependencies: Dependencies) {
  let stopped = false;
  let running = false;

  async function trigger(): Promise<void> {
    if (
      stopped ||
      running ||
      !dependencies.isVisible() ||
      !dependencies.isOnline()
    )
      return;

    running = true;
    try {
      await dependencies.synchronize();
    } finally {
      running = false;
    }
  }

  return {
    trigger,
    stop: () => {
      stopped = true;
    },
  };
}
