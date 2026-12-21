import { describe, expect, it, vi } from "vitest";
import { createLocalSaveRecord } from "@/game/persistence/local-save-record";
import { createTestGame } from "@/test/fixtures/test-game";
import type { CloudSave } from "./cloud-save-types";
import { createStartupSyncService } from "./startup-sync-service";
import type { SyncInspection } from "./sync-service";
import type { SyncState } from "./sync-store";

function setup() {
  const uid = "test-user";
  const game = createTestGame();
  const cloud: CloudSave = {
    saveId: 1,
    revision: 2,
    schemaVersion: game.schemaVersion,
    deviceId: "remote-device",
    deviceName: null,
    createdAt: "2026-12-01T10:00:00Z",
    updatedAt: "2026-12-01T11:00:00Z",
    save: game,
  };
  const local = {
    ...createLocalSaveRecord(game),
    sync: {
      ownerUid: uid,
      saveId: cloud.saveId,
      revision: cloud.revision,
      syncedGeneration: 1,
      lastSyncedAt: cloud.updatedAt,
    },
  };
  const initial: SyncInspection = {
    uid,
    local: null,
    cloud,
    decision: "initial-download",
  };
  const inspect = vi.fn(async (): Promise<SyncInspection> => initial);
  const download = vi.fn(
    async (): Promise<SyncInspection> => ({
      uid,
      local,
      cloud,
      decision: "up-to-date",
    }),
  );
  const setStatus = vi.fn<(state: Partial<SyncState>) => void>();
  const restoreAuthentication = vi.fn(async () => undefined);
  const prepareLocalSave = vi.fn(async () => undefined);
  const getCurrentUid = vi.fn<() => string | null>(() => uid);

  const startup = createStartupSyncService({
    service: { inspect, download },
    restoreAuthentication,
    prepareLocalSave,
    getCurrentUid,
    setStatus,
  });

  return {
    startup,
    initial,
    inspect,
    download,
    setStatus,
    restoreAuthentication,
    prepareLocalSave,
    getCurrentUid,
  };
}

describe("startup synchronization", () => {
  it("prepares local storage before downloading", async () => {
    const { startup, initial, inspect, download, setStatus, prepareLocalSave } =
      setup();

    await startup.initialize();

    expect(prepareLocalSave).toHaveBeenCalledBefore(inspect);
    expect(download).toHaveBeenCalledExactlyOnceWith(initial);
    expect(setStatus).toHaveBeenLastCalledWith({
      status: "synced",
      decision: "up-to-date",
      lastSyncedAt: initial.cloud?.updatedAt,
      error: null,
    });
  });

  it("does not overwrite conflicting progression", async () => {
    const { startup, initial, inspect, download, setStatus } = setup();

    inspect.mockResolvedValue({
      ...initial,
      local: createLocalSaveRecord(createTestGame()),
      decision: "conflict",
    });

    await startup.initialize();

    expect(download).not.toHaveBeenCalled();
    expect(setStatus).toHaveBeenLastCalledWith(
      expect.objectContaining({ status: "conflict", decision: "conflict" }),
    );
  });

  it("does not contact cloud storage when signed out", async () => {
    const { startup, getCurrentUid, inspect, download, setStatus } = setup();

    getCurrentUid.mockReturnValue(null);

    await startup.initialize();

    expect(inspect).not.toHaveBeenCalled();
    expect(download).not.toHaveBeenCalled();
    expect(setStatus).toHaveBeenLastCalledWith({ status: "signed-out" });
  });

  it("allows local initialization when the API fails", async () => {
    const { startup, inspect, download, setStatus } = setup();
    inspect.mockRejectedValue(new Error("Offline"));

    await expect(startup.initialize()).resolves.toBeUndefined();

    expect(download).not.toHaveBeenCalled();
    expect(setStatus).toHaveBeenLastCalledWith(
      expect.objectContaining({ status: "error" }),
    );
  });

  it("ignores late results from timed-out inspections", async () => {
    vi.useFakeTimers();

    try {
      const { startup, initial, inspect, download, setStatus } = setup();
      inspect.mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve(initial), 6000);
          }),
      );

      const initialization = startup.initialize();
      await vi.advanceTimersByTimeAsync(5000);
      await initialization;
      await vi.advanceTimersByTimeAsync(1000);

      expect(download).not.toHaveBeenCalled();
      expect(setStatus).toHaveBeenLastCalledWith(
        expect.objectContaining({ status: "error" }),
      );
    } finally {
      vi.useRealTimers();
    }
  });
});
