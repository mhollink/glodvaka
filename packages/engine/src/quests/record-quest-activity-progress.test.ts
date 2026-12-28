import type { GameContent } from "@glodvaka/content";
import {
  addInventoryItem,
  type GameSave,
  type QuestDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  advanceTestGame,
  createTestGame,
  START,
  startTestActivity,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { meetsQuestObjectives } from "./quest-objectives";
import { recordQuestActivityProgress } from "./record-quest-activity-progress";

const quest: QuestDefinition = {
  id: "training",
  name: "Training",
  description: "Gather and cook.",
  questPoints: 1,
  startNpcId: "test",
  completionNpcId: "test",
  journal: [],
  rewards: {},
  objectives: [
    {
      id: "logs",
      kind: "gather-items",
      description: "Chop three logs",
      activityId: "chop-birch",
      nodeId: "test-forest",
      itemId: "birch-log",
      quantity: 3,
    },
    {
      id: "fish",
      kind: "produce-items",
      description: "Cook four fish",
      activityId: "cook-herring",
      nodeId: "test-town",
      itemId: "cooked-herring",
      quantity: 4,
    },
  ],
};
const content: GameContent = { ...testContent, quests: { [quest.id]: quest } };
function active(): GameSave {
  return {
    ...createTestGame(content),
    quests: {
      [quest.id]: { status: "active", startedAt: START, objectiveProgress: {} },
    },
  };
}
const gathering = {
  activityId: "chop-birch",
  activityKind: "gathering",
  nodeId: "test-forest",
  itemsGained: { "birch-log": 2 },
  completedActions: 2,
} as const;

describe("Tracked quest objectives", () => {
  it("counts only matching acquired item quantities, capped at the target", () => {
    const game = active();
    expect(
      recordQuestActivityProgress(game, content, {
        ...gathering,
        nodeId: "wrong",
      }),
    ).toBe(game);
    expect(
      recordQuestActivityProgress(game, content, {
        ...gathering,
        activityId: "wrong",
      }),
    ).toBe(game);
    expect(
      recordQuestActivityProgress(game, content, {
        ...gathering,
        itemsGained: {},
      }),
    ).toBe(game);
    expect(
      recordQuestActivityProgress(game, content, {
        ...gathering,
        activityKind: "combat",
      }),
    ).toBe(game);
    const first = recordQuestActivityProgress(game, content, gathering);
    expect(first.quests[quest.id]?.objectiveProgress).toEqual({ logs: 2 });
    const second = recordQuestActivityProgress(first, content, gathering);
    expect(second.quests[quest.id]?.objectiveProgress).toEqual({ logs: 3 });
    expect(recordQuestActivityProgress(second, content, gathering)).toBe(
      second,
    );
    expect(game.quests[quest.id]?.objectiveProgress).toEqual({});
  });

  it("counts production outputs rather than completed actions and preserves finished objectives", () => {
    const first = recordQuestActivityProgress(active(), content, {
      ...gathering,
      itemsGained: { "birch-log": 3 },
      completedActions: 3,
    });
    const produced = {
      activityId: "cook-herring",
      activityKind: "production",
      nodeId: "test-town",
      itemsGained: { "cooked-herring": 2 },
      completedActions: 2,
    } as const;
    const half = recordQuestActivityProgress(first, content, produced);
    expect(meetsQuestObjectives(half, quest)).toBe(false);
    const ready = recordQuestActivityProgress(half, content, produced);
    expect(ready.quests[quest.id]?.objectiveProgress).toEqual({
      logs: 3,
      fish: 4,
    });
    expect(meetsQuestObjectives(ready, quest)).toBe(true);
  });

  it("does not count activity before acceptance or after completion", () => {
    const initial = createTestGame(content);
    expect(recordQuestActivityProgress(initial, content, gathering)).toBe(
      initial,
    );
    const completed: GameSave = {
      ...initial,
      quests: {
        [quest.id]: {
          status: "completed",
          startedAt: START,
          completedAt: START,
          objectiveProgress: { logs: 3, fish: 4 },
        },
      },
    };
    expect(recordQuestActivityProgress(completed, content, gathering)).toBe(
      completed,
    );
  });

  it("records actual simulated gains and produces identical progress across tick sizes", () => {
    const initial = startTestActivity(
      "test-forest",
      "chop-birch",
      active(),
      content,
    );
    const offline = advanceTestGame(initial, START + 30_000, content).state;
    let online = initial;
    for (let at = START + 1_000; at <= START + 30_000; at += 1_000) {
      online = advanceTestGame(online, at, content).state;
    }
    expect(offline.quests[quest.id]?.objectiveProgress).toEqual({ logs: 3 });
    expect(online.quests).toEqual(offline.quests);
  });

  it("counts multi-item production batches from real simulation", () => {
    const recipe = content.activities["cook-herring"];
    const fish = content.items["raw-herring"];
    if (recipe?.kind !== "production" || !fish)
      throw new Error("Missing fixture");
    const expanded: GameContent = {
      ...content,
      activities: {
        ...content.activities,
        [recipe.id]: {
          ...recipe,
          outputs: [{ itemId: "cooked-herring", quantity: 2 }],
        },
      },
    };
    const game = active();
    const supplied: GameSave = {
      ...game,
      character: {
        ...game.character,
        backpack: addInventoryItem(game.character.backpack, fish, 2),
      },
    };
    const initial = startTestActivity(
      "test-town",
      recipe.id,
      supplied,
      expanded,
    );
    const result = advanceTestGame(initial, START + 16_000, expanded);
    expect(result.summary.completedActions).toBe(2);
    expect(result.state.quests[quest.id]?.objectiveProgress).toEqual({
      fish: 4,
    });
  });

  it("updates multiple active quests without counting bank transfers", () => {
    const other = { ...quest, id: "other" };
    const expanded: GameContent = {
      ...content,
      quests: { ...content.quests, other },
    };
    const initial: GameSave = {
      ...active(),
      quests: {
        ...active().quests,
        other: { status: "active", startedAt: START, objectiveProgress: {} },
      },
    };
    expect(
      recordQuestActivityProgress(initial, expanded, {
        ...gathering,
        itemsGained: {},
      }),
    ).toBe(initial);
    const updated = recordQuestActivityProgress(initial, expanded, gathering);
    expect(updated.quests[quest.id]?.objectiveProgress).toEqual({ logs: 2 });
    expect(updated.quests.other?.objectiveProgress).toEqual({ logs: 2 });
  });
});
