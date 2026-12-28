import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, START } from "../testing/game-fixtures";
import { meetsQuestObjectives } from "./quest-objectives";
import { getQuestStageProgress } from "./quest-stages";

const quest: QuestDefinition = {
  id: "test-quest",
  name: "Test quest",
  description: "A test quest",
  questPoints: 1,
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

const mixedQuest: QuestDefinition = {
  ...quest,
  objectives: [
    {
      id: "kills",
      kind: "kill-monsters",
      description: "Defeat five chickens",
      monsterId: "test-chicken",
      quantity: 5,
    },
    {
      id: "conversation",
      kind: "speak-to-npc",
      description: "Speak to the scholar",
      npcId: "scholar",
    },
  ],
  stages: [
    { id: "combat", title: "Combat", objectiveIds: ["kills"] },
    { id: "report", title: "Report", objectiveIds: ["conversation"] },
  ],
};

describe("Combat and dialogue stages", () => {
  it("displays kill counters and incomplete conversations without item rows", () => {
    const stages = getQuestStageProgress(state({ kills: 2 }), mixedQuest);
    expect(stages[0]?.objectives[0]).toEqual({
      id: "kills",
      description: "Defeat five chickens",
      completed: false,
      counter: { current: 2, target: 5 },
      items: [],
    });
    expect(stages[1]?.objectives[0]).toEqual({
      id: "conversation",
      description: "Speak to the scholar",
      completed: false,
      items: [],
    });
  });

  it("requires both objectives and advances to the next incomplete stage", () => {
    const first = state({ kills: 5 });
    const stages = getQuestStageProgress(first, mixedQuest);
    expect(stages.find((stage) => !stage.completed)?.id).toBe("report");
    expect(meetsQuestObjectives(first, mixedQuest)).toBe(false);
    expect(meetsQuestObjectives(state({ conversation: 1 }), mixedQuest)).toBe(
      false,
    );
    const ready = state({ kills: 5, conversation: 1 });
    expect(meetsQuestObjectives(ready, mixedQuest)).toBe(true);
    expect(
      getQuestStageProgress(ready, mixedQuest).every(
        (stage) => stage.completed,
      ),
    ).toBe(true);
  });

  it("caps the displayed counter even when stored progress exceeds the target", () => {
    const stages = getQuestStageProgress(state({ kills: 8 }), mixedQuest);
    expect(stages[0]?.objectives[0]?.counter).toEqual({
      current: 5,
      target: 5,
    });
    expect(stages[0]?.completed).toBe(true);
  });

  it("preserves completed quest presentation without historical counters", () => {
    const game: GameSave = {
      ...state({}),
      quests: {
        [mixedQuest.id]: {
          status: "completed",
          startedAt: START,
          completedAt: START,
          objectiveProgress: {},
        },
      },
    };
    const stages = getQuestStageProgress(game, mixedQuest);
    expect(stages.every((stage) => stage.completed)).toBe(true);
    expect(stages[0]?.objectives[0]?.counter).toEqual({
      current: 5,
      target: 5,
    });
    expect(stages[1]?.objectives[0]?.counter).toBeUndefined();
    expect(meetsQuestObjectives(game, mixedQuest)).toBe(false);
  });
});
