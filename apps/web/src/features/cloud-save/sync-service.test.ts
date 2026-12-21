import "fake-indexeddb/auto";
import { describe, expect, it, vi } from "vitest";
import { createIndexedDbSaveRepository } from "@/game/persistence/indexed-db-save-repository";
import { createTestGame } from "@/test/fixtures/test-game";
import { CloudSaveApiError } from "./cloud-save-api-error";
import type { CloudSave } from "./cloud-save-types";
import { createSyncService } from "./sync-service";

function setup() {
  const repository = createIndexedDbSaveRepository(crypto.randomUUID());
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
  const getCurrentUid = vi.fn<() => string | null>(() => "test-user");
  const retrieve = vi.fn(async (): Promise<CloudSave | null> => cloud);
  const validateCloudSave = vi.fn(() => game);
  const synchronize = vi.fn(async () => cloud);
  const freshGame = { ...game, id: "fresh-game", randomState: 44 };
  const createInitialGame = vi.fn(() => freshGame);
  const restoreBackup = vi.fn(async () => cloud);
  const resolve = vi.fn(async () => ({
    ...cloud,
    revision: cloud.revision + 1,
  }));

  const service = createSyncService({
    repository,
    getCurrentUid,
    createApi: () => ({
      retrieve,
      synchronize,
      resolve,
      listBackups: vi.fn(async () => []),
      retrieveBackup: vi.fn(async () => {
        throw new Error("Not configured");
      }),
      restoreBackup,
    }),
    getDevice: () => ({ id: "local-device", name: null }),
    flushLocalSave: async () => undefined,
    createInitialGame,
    validateCloudSave,
  });

  return {
    repository,
    service,
    cloud,
    game,
    getCurrentUid,
    retrieve,
    resolve,
    synchronize,
    restoreBackup,
    createInitialGame,
    freshGame,
    validateCloudSave,
  };
}

describe("cloud save downloads", () => {
  it("installs a cloud save with its association", async () => {
    const { service, repository, cloud, game } = setup();

    const result = await service.download(await service.inspect());

    expect(result.decision).toBe("up-to-date");
    expect(await repository.loadRecord()).toMatchObject({
      game,
      generation: 1,
      sync: {
        ownerUid: "test-user",
        saveId: cloud.saveId,
        revision: cloud.revision,
        syncedGeneration: 1,
        lastSyncedAt: cloud.updatedAt,
      },
    });
  });

  it("downloads a newer revision over a clean linked snapshot", async () => {
    const { service, repository, game, cloud } = setup();

    await repository.save(game);
    const local = await repository.loadRecord();
    if (!local) throw new Error("Missing test save");

    await repository.acknowledgeSync(local, {
      ownerUid: "test-user",
      saveId: cloud.saveId,
      revision: 1,
      syncedGeneration: local.generation,
      lastSyncedAt: cloud.createdAt,
    });

    const inspection = await service.inspect();
    expect(inspection.decision).toBe("download");

    const result = await service.download(inspection);
    expect(result.decision).toBe("up-to-date");
    expect((await repository.loadRecord())?.sync?.revision).toBe(2);
  });

  it("marks reconciled progression as pending upload", async () => {
    const { service, repository, game, validateCloudSave } = setup();
    validateCloudSave.mockReturnValue({ ...game, randomState: 43 });

    const result = await service.download(await service.inspect());

    expect(result.decision).toBe("upload");
    expect(await repository.loadRecord()).toMatchObject({
      generation: 2,
      sync: { syncedGeneration: 1 },
    });
  });

  it("does not overwrite independent local progression", async () => {
    const { service, repository, game } = setup();
    await repository.save(game);
    const before = await repository.loadRecord();

    const inspection = await service.inspect();

    await expect(service.download(inspection)).rejects.toThrow(
      "Download is not permitted: conflict",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("does not install an incompatible cloud save", async () => {
    const { service, repository, validateCloudSave } = setup();

    validateCloudSave.mockImplementation(() => {
      throw new Error("Incompatible save");
    });

    await expect(service.download(await service.inspect())).rejects.toThrow(
      "Incompatible save",
    );
    expect(await repository.loadRecord()).toBeNull();
  });

  it("rejects account changes after inspection", async () => {
    const { service, repository, getCurrentUid } = setup();

    const inspection = await service.inspect();
    getCurrentUid.mockReturnValue("another-user");

    await expect(service.download(inspection)).rejects.toThrow(
      "Authenticated account changed",
    );
    expect(await repository.loadRecord()).toBeNull();
  });

  it("rejects account changes before committing the replacement", async () => {
    const { service, repository, getCurrentUid, game, validateCloudSave } =
      setup();

    const inspection = await service.inspect();
    validateCloudSave.mockImplementation(() => {
      getCurrentUid.mockReturnValue("another-user");
      return game;
    });

    await expect(service.download(inspection)).rejects.toThrow(
      "Authenticated account changed",
    );
    expect(await repository.loadRecord()).toBeNull();
  });

  it("rejects changes to local progression after inspection", async () => {
    const { service, repository, game } = setup();
    const inspection = await service.inspect();

    await repository.save(game);

    await expect(service.download(inspection)).rejects.toThrow(
      "Local save changed before replacement",
    );
    expect(await repository.load()).toEqual(game);
  });

  it("rejects an inspection whose request was cancelled", async () => {
    const { service, repository } = setup();
    const controller = new AbortController();
    controller.abort();

    await expect(service.inspect(controller.signal)).rejects.toThrow();
    expect(await repository.loadRecord()).toBeNull();
  });
});

describe("conflict resolution", () => {
  it("uses the reviewed revision and installs the returned revision", async () => {
    const { service, repository, game, resolve } = setup();
    await repository.save(game);
    const reviewed = await service.inspect();

    const result = await service.resolve(reviewed, "cloud");

    expect(resolve).toHaveBeenCalledWith(
      "cloud",
      expect.objectContaining({ saveId: 1, baseRevision: 2, save: game }),
      expect.any(AbortSignal),
    );
    expect(result.local?.sync?.revision).toBe(3);
  });

  it("rejects resolution if the cloud revision changed during review", async () => {
    const { service, repository, game, cloud, retrieve, resolve } = setup();
    await repository.save(game);
    const reviewed = await service.inspect();
    retrieve.mockResolvedValue({ ...cloud, revision: 3 });

    await expect(service.resolve(reviewed, "local")).rejects.toThrow(
      "Progression changed",
    );
    expect(resolve).not.toHaveBeenCalled();
    expect(await repository.load()).toEqual(game);
  });

  it("rejects resolution after signing into another account", async () => {
    const { service, repository, game, getCurrentUid, resolve } = setup();
    await repository.save(game);
    const reviewed = await service.inspect();
    getCurrentUid.mockReturnValue("another-user");

    await expect(service.resolve(reviewed, "local")).rejects.toThrow(
      "Progression changed",
    );
    expect(resolve).not.toHaveBeenCalled();
  });

  it("validates the cloud choice before requesting conflict resolution", async () => {
    const { service, repository, game, validateCloudSave, resolve } = setup();
    await repository.save(game);
    const reviewed = await service.inspect();
    validateCloudSave.mockImplementation(() => {
      throw new Error("Incompatible save");
    });

    await expect(service.resolve(reviewed, "cloud")).rejects.toThrow(
      "Incompatible save",
    );
    expect(resolve).not.toHaveBeenCalled();
  });
});

async function setupAccountMismatch() {
  const fixture = setup();
  const { repository, game } = fixture;

  await repository.save({
    ...game,
    id: "other-account-save",
    randomState: 43,
  });

  const local = await repository.loadRecord();
  if (!local) throw new Error("Missing test save");

  await repository.acknowledgeSync(local, {
    ownerUid: "another-user",
    saveId: 99,
    revision: 5,
    syncedGeneration: local.generation,
    lastSyncedAt: "2026-12-01T10:00:00Z",
  });

  const before = await repository.loadRecord();
  if (!before) throw new Error("Missing associated save");

  return { ...fixture, before };
}

describe("explicit account switching", () => {
  it("replaces another account's save without writing to the cloud", async () => {
    const {
      service,
      repository,
      cloud,
      game,
      before,
      synchronize,
      resolve,
      restoreBackup,
      createInitialGame,
    } = await setupAccountMismatch();

    const result = await service.switchAccount("test-user");

    expect(result.decision).toBe("up-to-date");
    expect(await repository.loadRecord()).toEqual(result.local);
    expect(result.local?.lineageId).not.toBe(before.lineageId);
    expect(result.local).toMatchObject({
      game,
      generation: 1,
      sync: {
        ownerUid: "test-user",
        saveId: cloud.saveId,
        revision: cloud.revision,
        syncedGeneration: 1,
      },
    });
    expect(synchronize).not.toHaveBeenCalled();
    expect(createInitialGame).not.toHaveBeenCalled();
    expect(resolve).not.toHaveBeenCalled();
    expect(restoreBackup).not.toHaveBeenCalled();
  });

  it("does not allow normal downloads to replace another account", async () => {
    const { service, repository, before } = await setupAccountMismatch();
    const inspection = await service.inspect();

    await expect(service.download(inspection)).rejects.toThrow(
      "Download is not permitted: account-mismatch",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("creates and associates a fresh save when the account is empty", async () => {
    const {
      service,
      repository,
      before,
      retrieve,
      synchronize,
      resolve,
      restoreBackup,
      createInitialGame,
      freshGame,
      validateCloudSave,
      cloud,
    } = await setupAccountMismatch();
    retrieve.mockResolvedValue(null);
    const metadata = { ...cloud, revision: 1 };
    synchronize.mockResolvedValue(metadata);
    validateCloudSave.mockReturnValue(freshGame);

    const result = await service.switchAccount("test-user");

    expect(createInitialGame).toHaveBeenCalledTimes(1);
    expect(synchronize).toHaveBeenCalledExactlyOnceWith(
      {
        saveId: null,
        baseRevision: null,
        schemaVersion: freshGame.schemaVersion,
        deviceId: "local-device",
        deviceName: null,
        save: freshGame,
      },
      expect.any(AbortSignal),
    );
    expect(result.local?.lineageId).not.toBe(before.lineageId);
    expect(result.local?.game).toEqual(freshGame);
    expect(result.local?.sync).toMatchObject({
      ownerUid: "test-user",
      saveId: metadata.saveId,
      revision: 1,
      syncedGeneration: 1,
    });
    expect(result.decision).toBe("up-to-date");
    expect(await repository.loadRecord()).toEqual(result.local);
    expect(resolve).not.toHaveBeenCalled();
    expect(restoreBackup).not.toHaveBeenCalled();
  });

  it("preserves the former local save when creation fails", async () => {
    const { service, repository, before, retrieve, synchronize } =
      await setupAccountMismatch();
    retrieve.mockResolvedValue(null);
    synchronize.mockRejectedValue(new Error("Creation failed"));

    await expect(service.switchAccount("test-user")).rejects.toThrow(
      "Creation failed",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("uses the existing cloud save if another device creates it first", async () => {
    const { service, repository, retrieve, synchronize, cloud, game } =
      await setupAccountMismatch();
    retrieve.mockResolvedValueOnce(null).mockResolvedValueOnce(cloud);
    synchronize.mockRejectedValue(new CloudSaveApiError(409, null));

    const result = await service.switchAccount("test-user");

    expect(synchronize).toHaveBeenCalledTimes(1);
    expect(retrieve).toHaveBeenCalledTimes(2);
    expect(result.local?.game).toEqual(game);
    expect(result.local?.sync?.revision).toBe(cloud.revision);
    expect(await repository.loadRecord()).toEqual(result.local);
  });

  it("does not install the new save after the authenticated user changes", async () => {
    const {
      service,
      repository,
      before,
      retrieve,
      synchronize,
      getCurrentUid,
      cloud,
    } = await setupAccountMismatch();
    retrieve.mockResolvedValue(null);
    synchronize.mockImplementation(async () => {
      getCurrentUid.mockReturnValue("third-user");
      return cloud;
    });

    await expect(service.switchAccount("test-user")).rejects.toThrow(
      "Authenticated account changed",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("preserves local progression when retrieval fails", async () => {
    const { service, repository, before, retrieve } =
      await setupAccountMismatch();
    retrieve.mockRejectedValue(new Error("Offline"));

    await expect(service.switchAccount("test-user")).rejects.toThrow("Offline");
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("preserves local progression when the cloud save is invalid", async () => {
    const { service, repository, before, validateCloudSave } =
      await setupAccountMismatch();
    validateCloudSave.mockImplementation(() => {
      throw new Error("Incompatible save");
    });

    await expect(service.switchAccount("test-user")).rejects.toThrow(
      "Incompatible save",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("rejects a stale confirmation from another authenticated account", async () => {
    const { service, repository, before, getCurrentUid, retrieve } =
      await setupAccountMismatch();
    getCurrentUid.mockReturnValue("third-user");

    await expect(service.switchAccount("test-user")).rejects.toThrow(
      "Authenticated account changed",
    );
    expect(retrieve).not.toHaveBeenCalled();
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("rejects a change of identity during validation", async () => {
    const {
      service,
      repository,
      before,
      game,
      getCurrentUid,
      validateCloudSave,
    } = await setupAccountMismatch();
    validateCloudSave.mockImplementation(() => {
      getCurrentUid.mockReturnValue("third-user");
      return game;
    });

    await expect(service.switchAccount("test-user")).rejects.toThrow(
      "Authenticated account changed",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });

  it("does not bypass normal conflict resolution for an independent save", async () => {
    const { service, repository, game } = setup();
    await repository.save(game);
    const before = await repository.loadRecord();

    await expect(service.switchAccount("test-user")).rejects.toThrow(
      "Account progression changed",
    );
    expect(await repository.loadRecord()).toEqual(before);
  });
});
