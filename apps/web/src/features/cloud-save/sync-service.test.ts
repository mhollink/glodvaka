import "fake-indexeddb/auto";
import { describe, expect, it, vi } from "vitest";
import { createIndexedDbSaveRepository } from "@/game/persistence/indexed-db-save-repository";
import { createTestGame } from "@/test/fixtures/test-game";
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
  const retrieve = vi.fn(async () => cloud);
  const validateCloudSave = vi.fn(() => game);
  const resolve = vi.fn(async () => ({
    ...cloud,
    revision: cloud.revision + 1,
  }));

  const service = createSyncService({
    repository,
    getCurrentUid,
    createApi: () => ({
      retrieve,
      synchronize: vi.fn(async () => cloud),
      resolve,
      listBackups: vi.fn(async () => []),
      retrieveBackup: vi.fn(async () => {
        throw new Error("Not configured");
      }),
      restoreBackup: vi.fn(async () => cloud),
    }),
    getDevice: () => ({ id: "local-device", name: null }),
    flushLocalSave: async () => undefined,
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
