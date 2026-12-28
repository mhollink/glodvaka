import type { GameContent } from "@glodvaka/content";
import {
  countBankItem,
  countInventoryItem,
  type GameSave,
  type LootNode,
  type QuestDefinition,
  questItemReceivedFlag,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { collectLoot } from "../activities/shared/activity-loot";
import {
  createActivityRuntime,
  createSimulationResult,
} from "../activities/shared/activity-runtime";
import {
  advanceTestGame,
  createTestGame,
  START,
  startTestActivity,
} from "../testing/game-fixtures";
import { chopBirch, testContent } from "../testing/test-content";
import { resolveLoot } from "./resolve-loot";

const quest: QuestDefinition = {
  id: "relic",
  name: "Relic",
  description: "Find the relic.",
  questPoints: 1,
  startNpcId: "test",
  completionNpcId: "test",
  objectives: [
    {
      id: "deliver",
      kind: "deliver-items",
      description: "Deliver the relic.",
      items: [{ itemId: "relic", quantity: 1 }],
    },
  ],
  journal: [],
  rewards: {},
};
const unique = {
  kind: "quest-item",
  itemId: "relic",
  oneIn: 1,
  requirements: [{ kind: "quest-status", questId: quest.id, status: "active" }],
} satisfies LootNode;
const activity = {
  ...chopBirch,
  rewards: { kind: "all", rewards: [unique, unique, chopBirch.rewards] },
} as const;
const content: GameContent = {
  ...testContent,
  items: {
    ...testContent.items,
    relic: {
      id: "relic",
      name: "Relic",
      category: "artifact",
      stackable: false,
    },
  },
  activities: { ...testContent.activities, [activity.id]: activity },
  quests: { [quest.id]: quest },
};
const flag = questItemReceivedFlag("relic");
function active(): GameSave {
  const state = createTestGame(content);
  return {
    ...state,
    quests: {
      [quest.id]: { status: "active", startedAt: START, objectiveProgress: {} },
    },
  };
}
function start(state: GameSave) {
  return startTestActivity("test-forest", activity.id, state, content);
}
function owned(state: GameSave) {
  return (
    countInventoryItem(state.character.backpack, "relic") +
    countBankItem(state.bank, "relic")
  );
}

describe("Unique quest loot", () => {
  it("does not roll without an eligible quest or a game context", () => {
    expect(resolveLoot(unique, content, 42)).toEqual({
      drops: [],
      coins: 0,
      randomState: 42,
    });
    const result = advanceTestGame(
      start(createTestGame(content)),
      START + 40_000,
      content,
    ).state;
    expect(owned(result)).toBe(0);
    expect(result.progressionFlags[flag]).toBeUndefined();
  });
  it("stores at most one copy across rolls, duplicate branches and offline banking", () => {
    const initial = start(active());
    const offline = advanceTestGame(initial, START + 180_000, content).state;
    let online = initial;
    for (let at = START + 1_000; at <= START + 180_000; at += 1_000) {
      online = advanceTestGame(online, at, content).state;
    }
    expect(owned(offline)).toBe(1);
    expect(offline.progressionFlags[flag]).toBe(true);
    expect(online).toEqual(offline);
    expect(initial.progressionFlags[flag]).toBeUndefined();
  });
  it("does not repeat a received item even when no longer owned", () => {
    const game = active();
    const result = advanceTestGame(
      start({ ...game, progressionFlags: { [flag]: true } }),
      START + 40_000,
      content,
    ).state;
    expect(owned(result)).toBe(0);
  });
  it("sets receipt only after successful storage", () => {
    const initial = start(active());
    const node = content.sites["test-forest"];
    if (!node) throw new Error("Missing test site");
    const full: GameSave = {
      ...initial,
      character: { ...initial.character, backpack: { capacity: 0, slots: [] } },
    };
    const runtime = createActivityRuntime(
      full,
      content,
      node,
      activity,
      START + 10_000,
    );
    collectLoot(runtime, unique);
    expect(runtime.progressionFlags[flag]).toBeUndefined();
    runtime.character = {
      ...runtime.character,
      backpack: { capacity: 1, slots: [] },
    };
    collectLoot(runtime, unique);
    expect(
      createSimulationResult(full, runtime).state.progressionFlags[flag],
    ).toBe(true);
  });
  it("allows discovery before starting a quest when explicitly configured", () => {
    const initial = start(createTestGame(content));
    const node = content.sites["test-forest"];
    if (!node) throw new Error("Missing test site");
    const runtime = createActivityRuntime(
      initial,
      content,
      node,
      activity,
      START + 10_000,
    );
    collectLoot(runtime, {
      ...unique,
      requirements: [
        { kind: "quest-status", questId: quest.id, status: "not-started" },
      ],
    });
    expect(runtime.progressionFlags[flag]).toBe(true);
  });
});
