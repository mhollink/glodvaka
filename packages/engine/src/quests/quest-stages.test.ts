import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, START } from "../testing/game-fixtures";
import { getQuestStageProgress } from "./quest-stages";

const quest: QuestDefinition = {
  id: "test-quest",
  name: "Test quest",
  description: "A test quest",
  startNpcId: "test-npc",
  completionNpcId: "test-npc",
  objectives: [
    {
      id: "a",
      kind: "produce-items",
      description: "First",
      activityId: "one",
      itemId: "one",
      quantity: 2,
    },
    {
      id: "b",
      kind: "produce-items",
      description: "Second",
      activityId: "two",
      itemId: "two",
      quantity: 1,
    },
    {
      id: "c",
      kind: "produce-items",
      description: "Third",
      activityId: "three",
      itemId: "three",
      quantity: 1,
    },
  ],
  stages: [
    { id: "first", title: "First", objectiveIds: ["a"] },
    { id: "second", title: "Second", objectiveIds: ["b", "c"] },
  ],
  journal: [],
  rewards: {},
};

function state(objectiveProgress: Record<string, number>): GameSave {
  return {
    ...createTestGame(),
    quests: {
      [quest.id]: { status: "active", startedAt: START, objectiveProgress },
    },
  };
}

describe("Quest stages", () => {
  it("shows the first incomplete group and preserves out-of-order progress", () => {
    const stages = getQuestStageProgress(state({ b: 1 }), quest);
    expect(stages.find((stage) => !stage.completed)?.id).toBe("first");
    expect(
      stages[1]?.objectives.map((objective) => objective.completed),
    ).toEqual([true, false]);
  });

  it("requires all objectives in a group", () => {
    const stages = getQuestStageProgress(state({ a: 2, b: 1 }), quest);
    expect(stages.find((stage) => !stage.completed)?.id).toBe("second");
    expect(
      getQuestStageProgress(state({ a: 2, b: 1, c: 1 }), quest).every(
        (stage) => stage.completed,
      ),
    ).toBe(true);
  });

  it("creates one stage per objective for quests without explicit stages", () => {
    const { stages: _stages, ...ungrouped } = quest;
    expect(
      getQuestStageProgress(state({}), ungrouped).map((stage) => stage.id),
    ).toEqual(["a", "b", "c"]);
  });
});
