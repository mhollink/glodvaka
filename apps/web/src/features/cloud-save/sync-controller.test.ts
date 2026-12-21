import { describe, expect, it, vi } from "vitest";
import { createLocalSaveRecord } from "@/game/persistence/local-save-record";
import { createTestGame } from "@/test/fixtures/test-game";
import type { CloudSave } from "./cloud-save-types";
import { createSyncController } from "./sync-controller";
import type { SyncDecision } from "./sync-decision";
import type { SyncInspection } from "./sync-service";
import { syncStore } from "./sync-store";

function setup(decision: SyncDecision) {
  const local = createLocalSaveRecord(createTestGame());
  const cloud: CloudSave = {
    saveId: 1,
    revision: 2,
    schemaVersion: local.game.schemaVersion,
    deviceId: "cloud",
    deviceName: null,
    createdAt: "2026-12-01T10:00:00Z",
    updatedAt: "2026-12-01T10:00:00Z",
    save: local.game,
  };
  const inspection: SyncInspection = { uid: "user", decision, local, cloud };
  const getCurrentUid = vi.fn<() => string | null>(() => "user");
  const isOnline = vi.fn(() => true);
  const service = {
    inspect: vi.fn(async () => inspection),
    upload: vi.fn(async () => undefined),
    download: vi.fn(async () => inspection),
    switchAccount: vi.fn(async (_uid: string) => inspection),
    resolve: vi.fn(async () => inspection),
    restoreBackup: vi.fn(async () => inspection),
    listBackups: vi.fn(async () => []),
    retrieveBackup: vi.fn(async () => {
      throw new Error("Not configured");
    }),
  };
  const reloadFromSave = vi.fn((replace: () => Promise<boolean>) => replace());
  const controller = createSyncController({
    service,
    getCurrentUid,
    isOnline,
    flushLocalSave: async () => undefined,
    reloadFromSave,
  });
  controller.accountChanged("user");
  return { controller, service, getCurrentUid, isOnline, reloadFromSave };
}

describe("automatic synchronization", () => {
  it("uploads associated pending progression", async () => {
    const { controller, service } = setup("upload");
    await controller.automatic("user");
    expect(service.upload).toHaveBeenCalledTimes(1);
  });

  it.each([
    "initial-upload",
    "conflict",
    "account-mismatch",
    "cloud-missing",
  ] as const)(
    "does not automatically overwrite or associate progression: %s",
    async (decision) => {
      const { controller, service } = setup(decision);
      await controller.automatic("user");
      expect(service.upload).not.toHaveBeenCalled();
      expect(service.download).not.toHaveBeenCalled();
      expect(service.switchAccount).not.toHaveBeenCalled();
      expect(service.resolve).not.toHaveBeenCalled();
    },
  );

  it("does not make API calls offline", async () => {
    const { controller, service, isOnline } = setup("upload");
    isOnline.mockReturnValue(false);
    await controller.automatic("user");
    expect(service.inspect).not.toHaveBeenCalled();
    expect(syncStore.getState().status).toBe("offline");
  });

  it("clears account-specific status on sign out", async () => {
    const { controller, getCurrentUid } = setup("conflict");
    await controller.automatic("user");
    getCurrentUid.mockReturnValue(null);
    controller.accountChanged(null);
    expect(syncStore.getState()).toMatchObject({
      status: "signed-out",
      decision: null,
      lastSyncedAt: null,
      error: null,
    });
  });
});

describe("explicit account switching", () => {
  it("runs the local replacement through runtime reload", async () => {
    const { controller, service, reloadFromSave } = setup("account-mismatch");

    await controller.switchAccount("user");

    expect(reloadFromSave).toHaveBeenCalledTimes(1);
    expect(service.switchAccount).toHaveBeenCalledExactlyOnceWith("user");
    expect(service.resolve).not.toHaveBeenCalled();
    expect(service.upload).not.toHaveBeenCalled();
  });

  it("reports a failed account switch without uploading old progression", async () => {
    const { controller, service } = setup("account-mismatch");
    service.switchAccount.mockRejectedValue(new Error("Creation failed"));

    await controller.switchAccount("user");

    expect(syncStore.getState()).toMatchObject({
      status: "error",
      error: "Unable to synchronize your progression.",
    });
    expect(service.upload).not.toHaveBeenCalled();
    expect(service.resolve).not.toHaveBeenCalled();
  });
});
