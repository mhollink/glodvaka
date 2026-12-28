import { gameContent } from "@glodvaka/content";
import type {
  GameSave,
  QuestObjectiveProgress,
  QuestProgress,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { testContent } from "@/test/fixtures/test-content";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import {
  getQuestProgressDifferences,
  getSavePreview,
} from "./save-comparison-model";

const completed: QuestProgress = {
  status: "completed",
  startedAt: TEST_TIMESTAMP,
  completedAt: TEST_TIMESTAMP,
  objectiveProgress: {},
};

function active(objectiveProgress: QuestObjectiveProgress): QuestProgress {
  return { status: "active", startedAt: TEST_TIMESTAMP, objectiveProgress };
}

function withQuests(quests: GameSave["quests"]): GameSave {
  return { ...createTestGame(), quests };
}

describe("Save quest comparison", () => {
  it("reports different completed quests even when completion counts match", () => {
    const local = withQuests({ "the-first-hearth": completed });
    const cloud = withQuests({ "fuel-for-the-fire": completed });
    expect(getQuestProgressDifferences(local, cloud)).toEqual([
      expect.objectContaining({
        local: "Completed",
        cloud: "Not started",
        quest: expect.objectContaining({ id: "the-first-hearth" }),
      }),
      expect.objectContaining({
        local: "Not started",
        cloud: "Completed",
        quest: expect.objectContaining({ id: "fuel-for-the-fire" }),
      }),
    ]);
  });

  it("shows a milestone and objective difference between two active saves", () => {
    const local = withQuests({
      "the-first-hearth": active({ "gather-wheat": 80 }),
    });
    const cloud = withQuests({
      "the-first-hearth": active({
        "gather-wheat": 100,
        "mill-flour": 25,
        "bake-bread": 50,
      }),
    });
    const differences = getQuestProgressDifferences(local, cloud);
    expect(differences).toHaveLength(1);
    expect(differences[0]).toMatchObject({
      local: "Milestone 1 of 2: Preparing bread for the village",
      cloud: "Milestone 2 of 2: Feed the hearth",
      objectives: expect.arrayContaining([
        expect.objectContaining({
          id: "gather-wheat",
          local: "80/100",
          cloud: "Completed",
        }),
      ]),
    });
  });

  it("shows differences even within a shared milestone", () => {
    const local = withQuests({
      "the-first-hearth": active({ "gather-wheat": 20 }),
    });
    const cloud = withQuests({
      "the-first-hearth": active({ "gather-wheat": 60 }),
    });
    const differences = getQuestProgressDifferences(local, cloud);
    expect(differences).toHaveLength(1);
    expect(differences[0]?.local).toBe(differences[0]?.cloud);
    expect(differences[0]?.objectives).toEqual([
      expect.objectContaining({
        id: "gather-wheat",
        local: "20/100",
        cloud: "60/100",
      }),
    ]);
  });

  it("does not mistake a completed objective for a completed quest", () => {
    const local = withQuests({
      "the-first-hearth": active({ "gather-wheat": 100 }),
    });
    const cloud = withQuests({ "the-first-hearth": completed });
    expect(getQuestProgressDifferences(local, cloud)[0]).toMatchObject({
      local: "Milestone 1 of 2: Preparing bread for the village",
      cloud: "Completed",
    });
  });

  it("ignores archived quests and timestamps when progress matches", () => {
    const local = withQuests({
      "the-first-hearth": completed,
      archived: completed,
    });
    const cloud = withQuests({
      "the-first-hearth": { ...completed, startedAt: TEST_TIMESTAMP - 1000 },
    });
    expect(getQuestProgressDifferences(local, cloud)).toEqual([]);
  });

  it("distinguishes a completed NPC conversation from a pending one", () => {
    const quest = gameContent.quests["fuel-for-the-fire"];
    if (!quest) throw new Error("Missing quest fixture");
    const objective = quest.objectives.find(
      (entry) => entry.kind === "speak-to-npc",
    );
    if (!objective) throw new Error("Missing dialogue fixture");
    const local = withQuests({ [quest.id]: active({}) });
    const cloud = withQuests({ [quest.id]: active({ [objective.id]: 1 }) });
    expect(
      getQuestProgressDifferences(local, cloud)[0]?.objectives,
    ).toContainEqual(
      expect.objectContaining({
        id: objective.id,
        local: "Not completed",
        cloud: "Completed",
      }),
    );
  });
  it("distinguishes pending deliveries from completed NPC handovers", () => {
    const local = {
      ...withQuests({ "wolves-at-the-gate": active({}) }),
      bank: { items: { "birch-plank": 100, "iron-ingot": 25 } },
    };
    const cloud = withQuests({ "wolves-at-the-gate": active({ fortify: 1 }) });
    const [difference] = getQuestProgressDifferences(local, cloud);
    expect(difference?.local).toContain("Milestone 1 of 4");
    expect(difference?.cloud).toContain("Milestone 2 of 4");
    expect(difference?.objectives).toContainEqual(
      expect.objectContaining({
        id: "fortify",
        local: expect.stringContaining("Pending delivery"),
        cloud: "Completed",
      }),
    );
  });

  it("compares combat counters and identifies saves ready to turn in", () => {
    const local = withQuests({
      "a-webbed-path": active({ "forest-spiders": 30, "giant-spiders": 15 }),
    });
    const cloud = withQuests({
      "a-webbed-path": active({ "forest-spiders": 40, "giant-spiders": 15 }),
    });
    expect(getQuestProgressDifferences(local, cloud)[0]).toMatchObject({
      cloud: "Ready to turn in",
      objectives: [
        expect.objectContaining({
          id: "forest-spiders",
          local: "30/40",
          cloud: "Completed",
        }),
      ],
    });
  });

  it("ignores inventory differences for delivery objectives in future milestones", () => {
    const local = withQuests({ "the-first-hearth": active({}) });
    const cloud = { ...local, bank: { items: { bread: 30 } } };
    expect(getQuestProgressDifferences(local, cloud)).toEqual([]);
  });
});

describe("Save preview", () => {
  it("reconciles an older save before comparing it", () => {
    const legacy = {
      ...createTestGame(),
      schemaVersion: 1,
      quests: { archived: completed },
    };
    expect(getSavePreview(legacy, testContent)?.quests).toEqual({});
    expect(legacy.quests).toEqual({ archived: completed });
  });

  it("does not treat incompatible data as an empty save", () => {
    expect(getSavePreview({ schemaVersion: 999 }, testContent)).toBeUndefined();
    expect(getSavePreview(null, testContent)).toBeUndefined();
  });
});
