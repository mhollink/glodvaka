import { gameContent } from "@glodvaka/content";
import {
  experienceForLevel,
  type GameSave,
  type QuestDefinition,
} from "@glodvaka/domain";
import { getQuestStageProgress } from "@glodvaka/engine";
import { describe, expect, it } from "vitest";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import {
  getJournalQuests,
  getQuestJournalEntry,
  getQuestTravelNpcIds,
  getSelectedJournalQuest,
  withSelectedJournalQuest,
} from "./journal-model";

function quest(id: string): QuestDefinition {
  return {
    id,
    name: id,
    description: id,
    questPoints: 1,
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
    const ash = gameContent.quests["more-than-a-morsel"];
    if (!ash) throw new Error("Missing quest fixture");
    const entry = getQuestJournalEntry(game, ash);
    expect(entry.startLocation).toBe("Goldvale / Eldenvik / Bjarne");
    expect(entry.status).toBe("locked");
    expect(entry.requirements).toEqual([
      { label: "Complete A Fisherman's Tale", type: "quest", met: false },
      {
        label: "Cooking level 12 (currently 1)",
        type: "skill-level",
        met: false,
      },
      {
        label: "Foraging level 5 (currently 1)",
        type: "skill-level",
        met: false,
      },
    ]);
    expect(getJournalQuests(game, [ash], "available")).toEqual([]);
    const trained: GameSave = {
      ...game,
      quests: {
        ...game.quests,
        "a-fishermans-tale": {
          status: "completed",
          startedAt: 0,
          completedAt: 0,
          objectiveProgress: {},
        },
      },
      character: {
        ...game.character,
        skills: {
          ...game.character.skills,
          cooking: experienceForLevel(12),
          foraging: experienceForLevel(5),
        },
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
      type: "quest",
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

describe("Quest travel destinations", () => {
  const definition: QuestDefinition = {
    ...quest("active"),
    startNpcId: "starter",
    completionNpcId: "finisher",
    objectives: [
      {
        id: "speak",
        kind: "speak-to-npc",
        npcId: "guide",
        description: "Speak",
      },
      {
        id: "deliver",
        kind: "deliver-items",
        npcId: "guide",
        items: [],
        description: "Deliver",
      },
      {
        id: "other",
        kind: "speak-to-npc",
        npcId: "smith",
        description: "Speak to smith",
      },
      {
        id: "kill",
        kind: "kill-monsters",
        monsterId: "wolf",
        quantity: 1,
        description: "Kill",
      },
      {
        id: "later",
        kind: "speak-to-npc",
        npcId: "finisher",
        description: "Return",
      },
    ],
    stages: [
      {
        id: "first",
        title: "First",
        objectiveIds: ["speak", "deliver", "other", "kill"],
      },
      { id: "second", title: "Second", objectiveIds: ["later"] },
    ],
  };

  it("uses the starting and completion NPC according to status", () => {
    expect(getQuestTravelNpcIds(definition, "available")).toEqual(["starter"]);
    expect(getQuestTravelNpcIds(definition, "ready")).toEqual(["finisher"]);
    expect(getQuestTravelNpcIds(definition, "locked")).toEqual([]);
    expect(getQuestTravelNpcIds(definition, "completed")).toEqual([]);
  });

  it("deduplicates NPCs and ignores non-NPC and future objectives", () => {
    const stage = getQuestStageProgress(game, definition)[0];
    expect(getQuestTravelNpcIds(definition, "active", stage)).toEqual([
      "guide",
      "smith",
    ]);
  });

  it("excludes completed NPC objectives", () => {
    const stage = getQuestStageProgress(game, definition)[0];
    if (!stage) throw new Error("Missing stage fixture");
    const completedNpcStage = {
      ...stage,
      objectives: stage.objectives.map((objective) => ({
        ...objective,
        completed: objective.id !== "kill",
      })),
    };
    expect(
      getQuestTravelNpcIds(definition, "active", completedNpcStage),
    ).toEqual([]);
    expect(getQuestTravelNpcIds(definition, "active")).toEqual([]);
  });
});

describe("journal quest deep links", () => {
  it("resolves the selected quest even if it is not in the active filter", () => {
    const params = new URLSearchParams("quest=the-first-hearth");
    expect(getSelectedJournalQuest(params)?.id).toBe("the-first-hearth");
  });

  it("ignores missing and unknown quest IDs", () => {
    expect(getSelectedJournalQuest(new URLSearchParams())).toBeUndefined();
    expect(
      getSelectedJournalQuest(new URLSearchParams("quest=missing")),
    ).toBeUndefined();
    expect(
      getSelectedJournalQuest(new URLSearchParams("quest=toString")),
    ).toBeUndefined();
  });

  it("opens and closes a quest without changing unrelated parameters", () => {
    const initial = new URLSearchParams("source=onboarding");
    const opened = withSelectedJournalQuest(initial, "the-first-hearth");
    expect(initial.get("quest")).toBeNull();
    expect(opened.get("quest")).toBe("the-first-hearth");
    expect(opened.get("source")).toBe("onboarding");

    const closed = withSelectedJournalQuest(opened, null);
    expect(closed.get("quest")).toBeNull();
    expect(closed.get("source")).toBe("onboarding");
  });
});
