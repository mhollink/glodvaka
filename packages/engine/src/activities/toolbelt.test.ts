import type { GameContent } from "@glodvaka/content";
import {
  type Equipment,
  type GatheringActivityDefinition,
  getEquippedTool,
  type ItemDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getPlayerCombatStats } from "../combat/player-stats";
import {
  advanceTestGame,
  createTestGame,
  executeTestCommand,
  START,
  startTestActivity,
} from "../testing/game-fixtures";
import { chopBirch, mineCopper, testContent } from "../testing/test-content";
import {
  getEffectiveActivityDuration,
  getGatheringSpeedMultiplier,
} from "./gathering-speed";

const hatchet = {
  id: "test-hatchet",
  name: "Test Hatchet",
  category: "tool",
  stackable: false,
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
  equipment: {
    ...hatchet.equipment,
    slot: "pickaxe",
    skillId: "mining",
    tier: 2,
  },
} satisfies ItemDefinition;

const fishingRod = {
  ...hatchet,
  id: "test-rod",
  name: "Test Fishing Rod",
  equipment: {
    ...hatchet.equipment,
    slot: "fishing-rod",
    skillId: "fishing",
    tier: 3,
  },
} satisfies ItemDefinition;

const woodcutting = {
  ...chopBirch,
  requiredTool: "hatchet",
} satisfies GatheringActivityDefinition;

const mining = {
  ...mineCopper,
  requiredTool: "pickaxe",
} satisfies GatheringActivityDefinition;

const fishing = {
  id: "catch-herring",
  name: "Catch Herring",
  kind: "gathering",
  skillId: "fishing",
  durationMs: 10_000,
  experiencePerAction: 8,
  rewards: { kind: "fixed", drops: [{ itemId: "raw-herring", quantity: 1 }] },
  requiredTool: "fishing-rod",
} satisfies GatheringActivityDefinition;

const content: GameContent = {
  ...testContent,
  items: {
    ...testContent.items,
    [hatchet.id]: hatchet,
    [pickaxe.id]: pickaxe,
    [fishingRod.id]: fishingRod,
  },
  activities: {
    ...testContent.activities,
    [woodcutting.id]: woodcutting,
    [mining.id]: mining,
    [fishing.id]: fishing,
  },
  routes: {
    ...testContent.routes,
    "forest-to-mine": {
      id: "forest-to-mine",
      fromId: "test-forest",
      toId: "test-mine",
      durationMs: 2_000,
    },
  },
};

const equipment: Equipment = {
  hatchet: hatchet.id,
  pickaxe: pickaxe.id,
  "fishing-rod": fishingRod.id,
};

const toolActivities = [
  { activity: woodcutting, nodeId: "test-forest", multiplier: 1.1 },
  { activity: mining, nodeId: "test-mine", multiplier: 1.21 },
  { activity: fishing, nodeId: "test-shore", multiplier: 1.331 },
] as const;

function gameWithTools(equipped: Equipment = equipment) {
  const game = createTestGame(content);

  return {
    ...game,
    character: { ...game.character, equipment: equipped },
  };
}

describe("equipped tool resolution", () => {
  it.each([hatchet, pickaxe, fishingRod])(
    "resolves $name from its own slot",
    (item) => {
      expect(
        getEquippedTool(equipment, item.equipment.slot, content.items),
      ).toEqual(item.equipment);
    },
  );

  const invalidEquipment: Equipment[] = [
    {},
    { hatchet: hatchet.id },
    { pickaxe: hatchet.id },
    { pickaxe: "copper-ore" },
    { pickaxe: "unknown-tool" },
  ];

  it.each(invalidEquipment)(
    "rejects absent, mismatched or invalid pickaxes (%j)",
    (equipped) => {
      expect(
        getEquippedTool(equipped, "pickaxe", content.items),
      ).toBeUndefined();
      expect(getGatheringSpeedMultiplier(mining, equipped, content.items)).toBe(
        1,
      );
      expect(
        getEffectiveActivityDuration(mining, equipped, content.items),
      ).toBe(mining.durationMs);
    },
  );

  it("ignores tools when no tool is required", () => {
    expect(
      getEquippedTool(equipment, undefined, content.items),
    ).toBeUndefined();
    expect(
      getGatheringSpeedMultiplier(chopBirch, equipment, content.items),
    ).toBe(1);
  });
});

describe("toolbelt activity speed", () => {
  it.each(toolActivities)(
    "uses only the matching tool's tier for $activity.name",
    ({ activity, multiplier }) => {
      expect(
        getGatheringSpeedMultiplier(activity, equipment, content.items),
      ).toBeCloseTo(multiplier);
      expect(
        getEffectiveActivityDuration(activity, equipment, content.items),
      ).toBe(Math.round(activity.durationMs / multiplier));
    },
  );

  it("accepts a tier-zero tool without granting a speed bonus", () => {
    const wornContent = {
      ...content,
      items: {
        ...content.items,
        [hatchet.id]: {
          ...hatchet,
          equipment: { ...hatchet.equipment, tier: 0 },
        },
      },
    };

    expect(
      getEffectiveActivityDuration(woodcutting, equipment, wornContent.items),
    ).toBe(woodcutting.durationMs);
    expect(
      startTestActivity(
        "test-forest",
        woodcutting.id,
        gameWithTools(),
        wornContent,
      ).activeActivity?.activityId,
    ).toBe(woodcutting.id);
  });

  it("does not grant a speed bonus to production or combat", () => {
    for (const id of ["cook-herring", "fight-chicken"]) {
      const activity = content.activities[id];
      if (!activity) throw new Error(`Missing test activity: ${id}`);
      expect(
        getGatheringSpeedMultiplier(activity, equipment, content.items),
      ).toBe(1);
    }
  });

  it("does not change player combat stats", () => {
    const character = createTestGame(content).character;

    expect(
      getPlayerCombatStats({ ...character, equipment }, content.items),
    ).toEqual(getPlayerCombatStats(character, content.items));
  });

  it("uses the equipped tool's effective duration during simulation", () => {
    const initial = startTestActivity(
      "test-forest",
      woodcutting.id,
      gameWithTools(),
      content,
    );
    const firstActionAt = START + 5_000 + Math.round(5_000 / 1.1);
    const before = advanceTestGame(initial, firstActionAt - 1, content);

    expect(before.summary.completedActions).toBe(0);
    expect(
      advanceTestGame(before.state, firstActionAt, content).summary
        .completedActions,
    ).toBe(1);
  });
});

describe("toolbelt activity commands", () => {
  it.each(toolActivities)(
    "requires the matching equipped tool for $activity.name",
    ({ activity, nodeId }) => {
      const game = gameWithTools();
      const { [activity.requiredTool]: toolId, ...otherTools } =
        game.character.equipment;
      if (!toolId) throw new Error("Missing test tool");

      const missing = {
        ...game,
        character: { ...game.character, equipment: otherTools },
        bank: { items: { [toolId]: 1 } },
      };

      expect(() =>
        startTestActivity(nodeId, activity.id, missing, content),
      ).toThrow(`requires an equipped ${activity.requiredTool}`);

      const inBackpack = {
        ...missing,
        bank: { items: {} },
        character: {
          ...missing.character,
          backpack: {
            ...missing.character.backpack,
            slots: [{ itemId: toolId, quantity: 1 }],
          },
        },
      };
      expect(() =>
        startTestActivity(nodeId, activity.id, inBackpack, content),
      ).toThrow(`requires an equipped ${activity.requiredTool}`);

      expect(
        startTestActivity(nodeId, activity.id, game, content).activeActivity
          ?.activityId,
      ).toBe(activity.id);
    },
  );

  it("rejects a tool of the wrong type in the required slot", () => {
    const game = gameWithTools({ pickaxe: hatchet.id });

    expect(() =>
      startTestActivity("test-mine", mining.id, game, content),
    ).toThrow("requires an equipped pickaxe");
  });

  it("switches gathering activities without visiting a bank", () => {
    const initial = startTestActivity(
      "test-forest",
      woodcutting.id,
      gameWithTools(),
      content,
    );
    const atForest = advanceTestGame(initial, START + 5_000, content).state;
    expect(atForest.character.nodeId).toBe("test-forest");

    const next = startTestActivity("test-mine", mining.id, atForest, content);

    expect(next.activeActivity?.phase).toBe("travel-to-activity");
    expect(next.activeActivity?.travel?.legs).toEqual([
      {
        routeId: "forest-to-mine",
        fromId: "test-forest",
        toId: "test-mine",
        durationMs: 2_000,
      },
    ]);
    const result = advanceTestGame(next, START + 7_000, content);

    expect(result.state.character.nodeId).toBe("test-mine");
    expect(result.state.character.equipment).toEqual(equipment);
    expect(result.state.activeActivity?.phase).toBe("working");
  });

  it("allows an already-running legacy activity to continue without a tool", () => {
    const legacy = startTestActivity("test-forest", chopBirch.id);

    expect(
      advanceTestGame(legacy, START + 10_000, content).summary.completedActions,
    ).toBe(1);
  });

  const equipmentCommands = [
    { type: "EQUIP_ITEM", itemId: pickaxe.id, source: "bank" },
    { type: "UNEQUIP_ITEM", slot: "hatchet" },
  ] as const;

  it.each(equipmentCommands)("rejects $type away from a bank", (command) => {
    const initial = gameWithTools({ hatchet: hatchet.id });
    const game = {
      ...initial,
      character: { ...initial.character, nodeId: "test-forest" },
      bank: { items: { [pickaxe.id]: 1 } },
    };

    expect(() => executeTestCommand(game, command, START, content)).toThrow(
      "You must be at a bank to change equipment.",
    );
  });

  it.each(equipmentCommands)(
    "rejects $type while an activity is running",
    (command) => {
      const initial = gameWithTools({ hatchet: hatchet.id });
      const withBank = { ...initial, bank: { items: { [pickaxe.id]: 1 } } };
      const game = startTestActivity(
        "test-forest",
        woodcutting.id,
        withBank,
        content,
      );

      expect(() => executeTestCommand(game, command, START, content)).toThrow(
        "Stop your current activity before changing equipment.",
      );
    },
  );
});
