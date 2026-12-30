import type { GameContent } from "@glodvaka/content";
import { type ItemDefinition, SAVE_SCHEMA_VERSION } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getSavePreview } from "@/features/cloud-save/save-comparison-model";
import { createInMemorySaveRepository } from "@/game/persistence/in-memory-save-repository";
import { createSaveManager } from "@/game/persistence/save-manager";
import { isGameSave } from "@/game/persistence/save-validation";
import { testContent } from "@/test/fixtures/test-content";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { migrateGameSave } from "./index";

const hatchet = {
  id: "test-hatchet",
  name: "Test Hatchet",
  stackable: false,
  category: "tool",
  equipment: {
    kind: "tool",
    slot: "hatchet",
    skillId: "woodcutting",
    tier: 1,
  },
} satisfies ItemDefinition;

const pickaxe = {
  ...hatchet,
  id: "test-pickaxe",
  name: "Test Pickaxe",
  equipment: { ...hatchet.equipment, slot: "pickaxe", skillId: "mining" },
} satisfies ItemDefinition;

const fishingRod = {
  ...hatchet,
  id: "test-rod",
  name: "Test Fishing Rod",
  equipment: { ...hatchet.equipment, slot: "fishing-rod", skillId: "fishing" },
} satisfies ItemDefinition;

const sword = {
  id: "test-sword",
  name: "Test Sword",
  stackable: false,
  category: "weapon",
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
  },
} satisfies ItemDefinition;

const content: GameContent = {
  ...testContent,
  items: {
    ...testContent.items,
    [hatchet.id]: hatchet,
    [pickaxe.id]: pickaxe,
    [fishingRod.id]: fishingRod,
    [sword.id]: sword,
  },
  activities: {
    "mine-copper": {
      id: "mine-copper",
      name: "Mine Copper",
      kind: "gathering",
      skillId: "mining",
      durationMs: 7_500,
      experiencePerAction: 6,
      requiredTool: "pickaxe",
      rewards: {
        kind: "fixed",
        drops: [{ itemId: "copper-ore", quantity: 1 }],
      },
    },
  },
  sites: {
    "test-mine": {
      id: "test-mine",
      name: "Test Mine",
      regionId: "test-region",
      activityIds: ["mine-copper"],
    },
  },
};

function createV2Save() {
  const game = createTestGame();

  // Legacy saves deliberately have a different schema and equipment shape.
  return {
    ...game,
    schemaVersion: 2,
    character: {
      ...game.character,
      coins: 123,
      equipment: { "main-hand": sword.id },
      backpack: {
        ...game.character.backpack,
        slots: [{ itemId: "copper-ore", quantity: 1 }],
      },
    },
    bank: { items: { "copper-ore": 42 } },
    progressionFlags: { "haldor-backpack-upgrades-unlocked": true },
    quests: {
      "test-quest": {
        status: "active",
        startedAt: TEST_TIMESTAMP - 1_000,
        objectiveProgress: { "test-objective": 3 },
      },
    },
  };
}

function withLegacyTool(tool: unknown) {
  const game = createV2Save();
  return {
    ...game,
    character: {
      ...game.character,
      equipment: { ...game.character.equipment, tool },
    },
  };
}

describe("save migration", () => {
  it.each([hatchet, pickaxe, fishingRod])(
    "migrates $name to its own slot without losing other data",
    (item) => {
      const legacy = withLegacyTool(item.id);
      const original = structuredClone(legacy);
      const migrated = migrateGameSave(legacy, content);

      expect(migrated).toEqual({
        ...legacy,
        schemaVersion: 3,
        character: {
          ...legacy.character,
          equipment: {
            "main-hand": sword.id,
            [item.equipment.slot]: item.id,
          },
        },
      });
      expect(legacy).toEqual(original);
      expect(isGameSave(migrated, content)).toBe(true);
      expect(migrateGameSave(migrated, content)).toBe(migrated);
    },
  );

  it("migrates a v2 save with no equipped tool", () => {
    const legacy = createV2Save();

    expect(migrateGameSave(legacy, content)).toEqual({
      ...legacy,
      schemaVersion: 3,
    });
  });

  it("preserves an ongoing mining session during migration", () => {
    const game = withLegacyTool(pickaxe.id);
    const legacy = {
      ...game,
      character: { ...game.character, nodeId: "test-mine" },
      activeActivity: {
        nodeId: "test-mine",
        activityId: "mine-copper",
        status: "running",
        phase: "working",
        elapsedMs: 1_234,
        travel: null,
      },
    };

    const migrated = migrateGameSave(legacy, content);

    expect(migrated).toEqual({
      ...legacy,
      schemaVersion: 3,
      character: {
        ...legacy.character,
        equipment: { "main-hand": sword.id, pickaxe: pickaxe.id },
      },
    });
    expect(isGameSave(migrated, content)).toBe(true);
  });

  it("recursively migrates v1 through v2 to the current schema", () => {
    const game = withLegacyTool(pickaxe.id);
    const legacy = {
      ...game,
      schemaVersion: 1,
      character: {
        ...game.character,
        backpack: {
          ...game.character.backpack,
          slots: [
            ...game.character.backpack.slots,
            { itemId: "outlaw-dispatch", quantity: 1 },
          ],
        },
      },
      bank: { items: { ...game.bank.items, "outlaw-dispatch": 1 } },
      progressionFlags: {
        ...game.progressionFlags,
        "quest-loot:outlaw-dispatch": true,
        "astrid-referred-vidar": true,
      },
    };

    const migrated = migrateGameSave(legacy, content);

    expect(migrated).toEqual({
      ...game,
      schemaVersion: SAVE_SCHEMA_VERSION,
      character: {
        ...game.character,
        equipment: { "main-hand": sword.id, pickaxe: pickaxe.id },
      },
      quests: {},
    });
    expect(isGameSave(migrated, content)).toBe(true);
  });

  it.each(["unknown-tool", sword.id, 123, null])(
    "does not silently discard an invalid legacy tool (%j)",
    (tool) => {
      const legacy = withLegacyTool(tool);

      expect(migrateGameSave(legacy, content)).toBe(legacy);
      expect(isGameSave(legacy, content)).toBe(false);
    },
  );

  it("does not overwrite an existing destination slot", () => {
    const game = withLegacyTool(pickaxe.id);
    const legacy = {
      ...game,
      character: {
        ...game.character,
        equipment: { ...game.character.equipment, pickaxe: pickaxe.id },
      },
    };

    expect(migrateGameSave(legacy, content)).toBe(legacy);
  });

  it("stops if a migration cannot advance the schema version", () => {
    const legacy = { schemaVersion: 2, character: { equipment: null } };

    expect(migrateGameSave(legacy, content)).toBe(legacy);
  });

  it("leaves supported current saves and future schemas untouched", () => {
    const current = createTestGame();
    const future = { ...current, schemaVersion: SAVE_SCHEMA_VERSION + 1 };

    expect(migrateGameSave(current, content)).toBe(current);
    expect(migrateGameSave(future, content)).toBe(future);
  });
});

describe("legacy save loading", () => {
  it("persists the migrated save through the save manager", async () => {
    const legacy = withLegacyTool(pickaxe.id);
    const repository = createInMemorySaveRepository(legacy);
    const manager = createSaveManager(repository, content);
    const expected = {
      ...legacy,
      schemaVersion: 3,
      character: {
        ...legacy.character,
        equipment: { "main-hand": sword.id, pickaxe: pickaxe.id },
      },
    };

    await expect(manager.load()).resolves.toEqual(expected);
    await expect(repository.load()).resolves.toEqual(expected);
    await expect(manager.load()).resolves.toEqual(expected);
  });

  it("preserves an incompatible legacy save instead of overwriting it", async () => {
    const legacy = withLegacyTool("unknown-tool");
    const repository = createInMemorySaveRepository(legacy);
    const manager = createSaveManager(repository, content);

    await expect(manager.load()).rejects.toThrow(
      "The saved game is invalid or incompatible.",
    );
    await expect(repository.load()).resolves.toEqual(legacy);
  });

  it.each([1, 2])("can preview a legacy v%i cloud save", (schemaVersion) => {
    const legacy = { ...withLegacyTool(fishingRod.id), schemaVersion };
    const original = structuredClone(legacy);

    const preview = getSavePreview(legacy, content);

    expect(preview?.schemaVersion).toBe(SAVE_SCHEMA_VERSION);
    expect(preview?.character.equipment).toEqual({
      "main-hand": sword.id,
      "fishing-rod": fishingRod.id,
    });
    expect(legacy).toEqual(original);
  });
});
