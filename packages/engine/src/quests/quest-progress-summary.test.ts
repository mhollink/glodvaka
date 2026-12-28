import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, START } from "../testing/game-fixtures";
import { getQuestProgressSummary } from "./quest-progress-summary";

function quest(id: string, questPoints: QuestWeight): QuestDefinition {
  return {
    id,
    name: id,
    description: id,
    questPoints,
    startNpcId: "npc",
    completionNpcId: "npc",
    objectives: [],
    journal: [],
    rewards: {},
  };
}

const content = {
  quests: {
    simple: quest("simple", QuestWeight.Minor),
    epic: quest("epic", QuestWeight.Epic),
    major: quest("major", QuestWeight.Major),
  },
};
const completed = {
  status: "completed",
  startedAt: START,
  completedAt: START,
  objectiveProgress: {},
} as const;

describe("Quest progression summary", () => {
  it("counts only completed, registered quests, weighted by their definitions", () => {
    const state = {
      ...createTestGame(),
      quests: {
        epic: completed,
        archived: completed,
        major: {
          status: "active" as const,
          startedAt: START,
          objectiveProgress: {},
        },
      },
    };
    expect(getQuestProgressSummary(state, content)).toEqual({
      completedQuests: 1,
      totalQuests: 3,
      earnedQuestPoints: 5,
      totalQuestPoints: 10,
    });
  });

  it("derives points for existing saves and reflects changed weights", () => {
    const state = { ...createTestGame(), quests: { epic: completed } };
    expect(getQuestProgressSummary(state, content).earnedQuestPoints).toBe(5);
    expect(
      getQuestProgressSummary(state, {
        quests: { epic: quest("epic", QuestWeight.Major) },
      }),
    ).toEqual({
      completedQuests: 1,
      totalQuests: 1,
      earnedQuestPoints: 4,
      totalQuestPoints: 4,
    });
  });

  it("handles fresh saves and empty content", () => {
    const state = createTestGame();
    expect(getQuestProgressSummary(state, content)).toEqual({
      completedQuests: 0,
      totalQuests: 3,
      earnedQuestPoints: 0,
      totalQuestPoints: 10,
    });
    expect(getQuestProgressSummary(state, { quests: {} })).toEqual({
      completedQuests: 0,
      totalQuests: 0,
      earnedQuestPoints: 0,
      totalQuestPoints: 0,
    });
  });
});
