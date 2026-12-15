import { gameContent } from "@glodvaka/content";
import {
  experienceForLevel,
  type GameSave,
  type QuestDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { getJournalQuests, getQuestJournalEntry } from "./journal-model";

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
  it("shows only completed quests in the completed filter", () => {
    expect(
      getJournalQuests(game, quests, "completed").map((quest) => quest.id),
    ).toEqual(["completed"]);
  });
  it("includes unstarted quests in the all and available filters", () => {
    expect(getJournalQuests(game, quests, "all")).toEqual(quests);
    expect(getJournalQuests(game, quests, "available")).toEqual([quests[0]]);
  });
  it("resolves the starting region, node and NPC; shows unmet levels", () => {
    const ash = gameContent.quests["a-meal-from-the-ash"];
    if (!ash) throw new Error("Missing quest fixture");
    const entry = getQuestJournalEntry(game, ash);
    expect(entry.startLocation).toBe("Ashenfields / Reykdal / Signy");
    expect(entry.status).toBe("locked");
    expect(entry.requirements).toEqual([
      { label: "Foraging level 50 (currently 1)", met: false },
    ]);
    expect(getJournalQuests(game, [ash], "available")).toEqual([]);
    const trained: GameSave = {
      ...game,
      character: {
        ...game.character,
        skills: { ...game.character.skills, foraging: experienceForLevel(50) },
      },
    };
    expect(getQuestJournalEntry(trained, ash).status).toBe("available");
    expect(getJournalQuests(trained, [ash], "available")).toEqual([ash]);
  });
  it("describes a missing prerequisite quest by name", () => {
    const shield = gameContent.quests["a-shield-for-the-road"];
    if (!shield) throw new Error("Missing quest fixture");
    expect(getQuestJournalEntry(game, shield).requirements).toContainEqual({
      label: "Complete Tools of the Trade",
      met: false,
    });
  });
  it("keeps existing active and completed quests regardless of new gates", () => {
    const requirements = [
      { kind: "skill-level" as const, skillId: "mining", level: 99 },
    ];
    const active = { ...quest("active"), requirements };
    const completed = { ...quest("completed"), requirements };
    expect(getQuestJournalEntry(game, active).status).toBe("active");
    expect(getQuestJournalEntry(game, completed).status).toBe("completed");
  });
});
