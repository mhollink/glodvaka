import { gameContent } from "@glodvaka/content";
import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { getAvailableQuestNpcIds } from "./npc-catalog";

const firstQuest = gameContent.quests["the-first-hearth"];
if (!firstQuest) throw new Error("Missing first quest fixture");

const game = createTestGame();

function withQuest(
  questId: string,
  status: "active" | "completed",
  state: GameSave = game,
): GameSave {
  return {
    ...state,
    quests: {
      ...state.quests,
      [questId]:
        status === "active"
          ? {
              status,
              startedAt: TEST_TIMESTAMP,
              objectiveProgress: {},
            }
          : {
              status,
              startedAt: TEST_TIMESTAMP,
              completedAt: TEST_TIMESTAMP,
              objectiveProgress: {},
            },
    },
  };
}

describe("NPCs offering available quests", () => {
  it("does not display quest offers before the game loads", () => {
    expect(getAvailableQuestNpcIds(null, gameContent).size).toBe(0);
  });

  it("marks Astrid for the first quest even if the player is elsewhere", () => {
    expect(getAvailableQuestNpcIds(game, gameContent).has("astrid")).toBe(true);
    expect(getAvailableQuestNpcIds(game, gameContent).has("eirikr")).toBe(
      false,
    );
  });

  it("removes the offer when the quest is accepted and restores it when the next quest unlocks", () => {
    const active = withQuest(firstQuest.id, "active");
    const completed = withQuest(firstQuest.id, "completed");

    expect(getAvailableQuestNpcIds(active, gameContent).has("astrid")).toBe(
      false,
    );
    expect(getAvailableQuestNpcIds(completed, gameContent).has("astrid")).toBe(
      true,
    );
    expect(
      getAvailableQuestNpcIds(
        withQuest("fuel-for-the-fire", "active", completed),
        gameContent,
      ).has("astrid"),
    ).toBe(false);
  });

  it("does not mark NPCs for completed quests or quests ready to turn in", () => {
    const quest: QuestDefinition = {
      ...firstQuest,
      objectives: [],
      stages: [],
    };
    const content = { ...gameContent, quests: { [quest.id]: quest } };

    expect(
      getAvailableQuestNpcIds(withQuest(quest.id, "active"), content).size,
    ).toBe(0);
    expect(
      getAvailableQuestNpcIds(withQuest(quest.id, "completed"), content).size,
    ).toBe(0);
  });

  it("checks skill requirements and deduplicates NPCs offering multiple quests", () => {
    const second: QuestDefinition = {
      ...firstQuest,
      id: "another-quest",
      requirements: [{ kind: "skill-level", skillId: "mining", level: 99 }],
    };
    const content = {
      ...gameContent,
      quests: { [firstQuest.id]: firstQuest, [second.id]: second },
    };

    expect(
      getAvailableQuestNpcIds(withQuest(firstQuest.id, "completed"), content)
        .size,
    ).toBe(0);

    const bothAvailable = {
      ...content,
      quests: {
        ...content.quests,
        [second.id]: { ...second, requirements: [] },
      },
    };
    expect([...getAvailableQuestNpcIds(game, bothAvailable)]).toEqual([
      "astrid",
    ]);
  });
});
