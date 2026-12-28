import { gameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import {
  GETTING_STARTED_QUEST_ID,
  shouldShowGettingStarted,
} from "./getting-started-model";

describe("getting-started guidance", () => {
  const game = createTestGame();

  it("shows guidance for an unstarted, available first quest", () => {
    expect(shouldShowGettingStarted(game)).toBe(true);
  });

  it("does not show guidance before a save has loaded", () => {
    expect(shouldShowGettingStarted(null)).toBe(false);
  });

  it("hides guidance as soon as the first quest is accepted", () => {
    const active: GameSave = {
      ...game,
      quests: {
        [GETTING_STARTED_QUEST_ID]: {
          status: "active",
          startedAt: TEST_TIMESTAMP,
          objectiveProgress: {},
        },
      },
    };

    expect(shouldShowGettingStarted(active)).toBe(false);
    expect(shouldShowGettingStarted(game)).toBe(true);
  });

  it("keeps guidance hidden for a completed first quest", () => {
    const completed: GameSave = {
      ...game,
      quests: {
        [GETTING_STARTED_QUEST_ID]: {
          status: "completed",
          startedAt: TEST_TIMESTAMP,
          completedAt: TEST_TIMESTAMP,
          objectiveProgress: {},
        },
      },
    };

    expect(shouldShowGettingStarted(completed)).toBe(false);
  });

  it("ignores a missing first quest", () => {
    expect(shouldShowGettingStarted(game, { ...gameContent, quests: {} })).toBe(
      false,
    );
  });

  it("does not advertise a first quest with unmet requirements", () => {
    const quest = gameContent.quests[GETTING_STARTED_QUEST_ID];
    if (!quest) throw new Error("Missing first quest fixture");

    expect(
      shouldShowGettingStarted(game, {
        ...gameContent,
        quests: {
          [quest.id]: {
            ...quest,
            requirements: [
              { kind: "skill-level", skillId: "mining", level: 99 },
            ],
          },
        },
      }),
    ).toBe(false);
  });
});
