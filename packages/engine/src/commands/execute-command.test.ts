import {
  countBankItem,
  countInventoryItem,
  experienceForLevel,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  advanceTestGame,
  createTestGame,
  executeTestCommand,
  START,
  startTestActivity,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";

describe("game commands", () => {
  it("rejects a valid activity at the wrong site", () => {
    expect(() => startTestActivity("test-forest", "mine-copper")).toThrow(
      /not available/,
    );
  });

  it("starts traveling before performing an activity", () => {
    const initial = createTestGame();
    const result = executeTestCommand(
      initial,
      {
        type: "START_ACTIVITY",
        nodeId: "test-forest",
        activityId: "chop-birch",
      },
      START,
    );
    expect(result.state.activeActivity?.phase).toBe("travel-to-activity");
    expect(result.state.character.nodeId).toBe("test-town");
    expect(result.summary.completedActions).toBe(0);
  });

  it("can stop during an unfinished banking operation", () => {
    const initial = startTestActivity("test-forest", "chop-birch");
    const banking = advanceTestGame(initial, START + 65_000);
    expect(banking.state.activeActivity?.phase).toBe("banking");
    const stopped = executeTestCommand(
      banking.state,
      { type: "STOP_ACTIVITY" },
      START + 70_000,
    );
    expect(stopped.state.activeActivity).toBeNull();
    expect(countBankItem(stopped.state.bank, "birch-log")).toBe(0);
    expect(
      countInventoryItem(stopped.state.character.backpack, "birch-log"),
    ).toBe(10);
  });

  it("rejects activities with unmet skill requirements", () => {
    const activity = testContent.activities["mine-copper"];

    if (!activity) throw new Error("Missing test activity");

    const content = {
      ...testContent,
      activities: {
        ...testContent.activities,
        "mine-copper": {
          ...activity,
          requirements: [{ skillId: "mining", level: 10 }],
        },
      },
    };

    expect(() =>
      startTestActivity(
        "test-mine",
        "mine-copper",
        createTestGame(content),
        content,
      ),
    ).toThrow(/Skill requirements not met/);
  });

  it("starts an activity when its skill requirements are met", () => {
    const activity = testContent.activities["mine-copper"];

    if (!activity) throw new Error("Missing test activity");

    const content = {
      ...testContent,
      activities: {
        ...testContent.activities,
        "mine-copper": {
          ...activity,
          requirements: [{ skillId: "mining", level: 10 }],
        },
      },
    };

    const initial = createTestGame(content);

    const game = {
      ...initial,
      character: {
        ...initial.character,
        skills: {
          ...initial.character.skills,
          mining: experienceForLevel(10),
        },
      },
    };

    const result = startTestActivity("test-mine", "mine-copper", game, content);

    expect(result.activeActivity?.activityId).toBe("mine-copper");
  });
});
