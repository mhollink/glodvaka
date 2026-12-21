import "fake-indexeddb/auto";
import { createStore, set } from "idb-keyval";
import { beforeEach, describe, expect, it } from "vitest";
import { createTestGame } from "@/test/fixtures/test-game";
import { createIndexedDbSaveRepository } from "./indexed-db-save-repository";
import { createLocalSaveRecord } from "./local-save-record";

const databaseName = "glodvaka-test";

const repository = createIndexedDbSaveRepository(databaseName);

describe("IndexedDB save repository", () => {
  beforeEach(async () => {
    await repository.remove();
  });

  it("returns undefined when no save exists", async () => {
    await expect(repository.load()).resolves.toBeUndefined();
  });

  it("persists a game", async () => {
    const game = createTestGame();

    await repository.save(game);

    await expect(repository.load()).resolves.toEqual(game);
  });

  it("replaces an existing game", async () => {
    const game = createTestGame();

    const updated = {
      ...game,
      character: {
        ...game.character,
        coins: 250,
      },
    };

    await repository.save(game);
    await repository.save(updated);

    await expect(repository.load()).resolves.toEqual(updated);
  });

  it("removes an existing game", async () => {
    await repository.save(createTestGame());
    await repository.remove();

    await expect(repository.load()).resolves.toBeUndefined();
  });

  it("loads data through another repository instance", async () => {
    const game = createTestGame();

    await repository.save(game);

    const other = createIndexedDbSaveRepository(databaseName);

    await expect(other.load()).resolves.toEqual(game);
  });

  it("does not increment generation for unchanged progression", async () => {
    const game = createTestGame();

    await repository.save(game);
    const original = await repository.loadRecord();
    await repository.save(structuredClone(game));

    expect(await repository.loadRecord()).toEqual(original);
  });

  it("increments generation when progression changes", async () => {
    const game = createTestGame();
    await repository.save(game);

    await repository.save({
      ...game,
      lastSimulatedAt: game.lastSimulatedAt + 1000,
    });

    expect((await repository.loadRecord())?.generation).toBe(2);
  });

  it("preserves legacy saves when wrapping them", async () => {
    const game = createTestGame();
    await set("primary", game, createStore(databaseName, "saves"));

    expect(await repository.loadRecord()).toBeNull();
    expect(await repository.load()).toEqual(game);

    await repository.save(game);

    expect(await repository.loadRecord()).toMatchObject({
      game,
      generation: 1,
      sync: null,
    });
  });

  it("installs a downloaded snapshot on an empty device", async () => {
    const replacement = createLocalSaveRecord(createTestGame());

    await repository.replace(null, replacement);

    expect(await repository.loadRecord()).toEqual(replacement);
  });

  it("rejects replacement when local progression changed", async () => {
    const game = createTestGame();
    await repository.save(game);

    const snapshot = await repository.loadRecord();
    if (!snapshot) throw new Error("Missing test save");

    const updated = {
      ...game,
      lastSimulatedAt: game.lastSimulatedAt + 1000,
    };
    await repository.save(updated);

    await expect(repository.replace(snapshot, snapshot)).rejects.toThrow(
      "Local save changed before replacement.",
    );
    expect(await repository.load()).toEqual(updated);
  });

  it("does not replace a save if the identity guard fails", async () => {
    const replacement = createLocalSaveRecord(createTestGame());

    await expect(
      repository.replace(null, replacement, () => {
        throw new Error("Authenticated account changed.");
      }),
    ).rejects.toThrow("Authenticated account changed.");

    expect(await repository.loadRecord()).toBeNull();
  });

  it("acknowledges only the uploaded generation", async () => {
    const game = createTestGame();
    await repository.save(game);

    const snapshot = await repository.loadRecord();
    if (!snapshot) throw new Error("Missing test save");

    const updated = {
      ...game,
      lastSimulatedAt: game.lastSimulatedAt + 1000,
    };
    await repository.save(updated);

    const sync = {
      ownerUid: "test-user",
      saveId: 1,
      revision: 1,
      syncedGeneration: snapshot.generation,
      lastSyncedAt: "2026-12-01T10:00:00Z",
    };

    await repository.acknowledgeSync(snapshot, sync);

    expect(await repository.loadRecord()).toMatchObject({
      game: updated,
      generation: 2,
      sync,
    });

    await repository.save({
      ...updated,
      lastSimulatedAt: updated.lastSimulatedAt + 1000,
    });

    expect(await repository.loadRecord()).toMatchObject({
      generation: 3,
      sync,
    });
  });
});
