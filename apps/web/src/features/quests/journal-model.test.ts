import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { getJournalQuests } from "./journal-model";

function quest(id: string): QuestDefinition {
  return {
    id,
    name: id,
    description: id,
    startNpcId: "npc",
    completionNpcId: "npc",
    objectives: [],
    journal: [],
    rewards: {},
  };
}

const quests = [quest("unstarted"), quest("active"), quest("completed")];
const game: GameSave = {
  ...createTestGame(),
  quests: {
    active: {
      status: "active",
      startedAt: TEST_TIMESTAMP,
      objectiveProgress: {},
    },
    completed: {
      status: "completed",
      startedAt: TEST_TIMESTAMP,
      completedAt: TEST_TIMESTAMP,
      objectiveProgress: {},
    },
  },
};

describe("Journal filters", () => {
  it("shows only active quests in the active filter", () => {
    expect(
      getJournalQuests(game, quests, "active").map((quest) => quest.id),
    ).toEqual(["active"]);
  });
  it("shows active and completed quests in the discovered filter", () => {
    expect(
      getJournalQuests(game, quests, "discovered").map((quest) => quest.id),
    ).toEqual(["active", "completed"]);
  });
  it("shows unstarted quests only in the all filter", () => {
    expect(getJournalQuests(game, quests, "all")).toEqual(quests);
  });
});
