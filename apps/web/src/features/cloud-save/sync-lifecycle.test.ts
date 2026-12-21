import { describe, expect, it, vi } from "vitest";
import { createSyncLifecycle } from "./sync-lifecycle";

describe("cloud synchronization lifecycle", () => {
  it("only triggers while visible and online", async () => {
    const synchronize = vi.fn(async () => undefined);
    const isVisible = vi.fn(() => false);
    const isOnline = vi.fn(() => false);
    const lifecycle = createSyncLifecycle({ synchronize, isVisible, isOnline });

    await lifecycle.trigger();
    isVisible.mockReturnValue(true);
    await lifecycle.trigger();
    expect(synchronize).not.toHaveBeenCalled();

    isOnline.mockReturnValue(true);
    await lifecycle.trigger();
    expect(synchronize).toHaveBeenCalledTimes(1);
  });

  it("coalesces overlapping triggers and stops on cleanup", async () => {
    let finish = () => {};
    const synchronize = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    const lifecycle = createSyncLifecycle({
      synchronize,
      isVisible: () => true,
      isOnline: () => true,
    });

    const first = lifecycle.trigger();
    await lifecycle.trigger();
    expect(synchronize).toHaveBeenCalledTimes(1);

    finish();
    await first;
    lifecycle.stop();
    await lifecycle.trigger();
    expect(synchronize).toHaveBeenCalledTimes(1);
  });

  it("allows retry after a failed trigger", async () => {
    const synchronize = vi.fn(async () => undefined);
    synchronize.mockRejectedValueOnce(new Error("offline"));
    const lifecycle = createSyncLifecycle({
      synchronize,
      isVisible: () => true,
      isOnline: () => true,
    });

    await expect(lifecycle.trigger()).rejects.toThrow("offline");
    await lifecycle.trigger();
    expect(synchronize).toHaveBeenCalledTimes(2);
  });
});
