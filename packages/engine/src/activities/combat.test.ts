import {
  experienceForLevel,
  levelForSkill,
  maxHitpointsForCharacter,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  advanceTestGame,
  createTestGame,
  executeTestCommand,
  START,
} from "../testing/game-fixtures";

function startCombat() {
  const initial = createTestGame();
  return executeTestCommand(
    {
      ...initial,
      character: {
        ...initial.character,
        skills: {
          ...initial.character.skills,
          constitution: experienceForLevel(11) - 3,
        },
      },
    },
    {
      type: "START_ACTIVITY",
      nodeId: "test-farm",
      activityId: "fight-chicken",
    },
    START,
  ).state;
}

describe("combat activity", () => {
  it("increases Constitution while fighting", () => {
    const result = advanceTestGame(startCombat(), START + 60_000);
    expect(result.summary.completedActions).toBeGreaterThan(0);
    expect(
      levelForSkill(result.state.character.skills, "constitution"),
    ).toBeGreaterThanOrEqual(11);
    expect(
      maxHitpointsForCharacter(result.state.character),
    ).toBeGreaterThanOrEqual(11);
  });

  it("remains deterministic while leveling Constitution", () => {
    const initial = startCombat();
    const until = START + 3_600_000;
    const direct = advanceTestGame(initial, until);
    let chunked = initial;
    for (let at = START + 10_000; at <= until; at += 10_000) {
      chunked = advanceTestGame(chunked, at).state;
    }
    expect(chunked).toEqual(direct.state);
  });
});

describe("Combat style experience", () => {
  it.each([
    {
      style: "controlled",
      skillId: "attack",
    },
    {
      style: "aggressive",
      skillId: "strength",
    },
    {
      style: "defensive",
      skillId: "defense",
    },
  ] as const)("trains $skillId when using $style", ({ style, skillId }) => {
    const initial = createTestGame();

    const started = executeTestCommand(
      initial,
      {
        type: "START_ACTIVITY",
        nodeId: "test-farm",
        activityId: "fight-chicken",
        combatStyle: style,
      },
      START,
    ).state;

    const result = advanceTestGame(started, START + 60_000);

    const kills = result.summary.completedActions;

    expect(kills).toBeGreaterThan(0);

    expect(result.summary.experienceGained).toEqual({
      [skillId]: kills * 9,
      constitution: kills * 3,
    });

    expect(result.state.activeActivity?.combatStyle).toBe(style);
  });

  it("defaults to controlled combat", () => {
    const state = executeTestCommand(
      createTestGame(),
      {
        type: "START_ACTIVITY",
        nodeId: "test-farm",
        activityId: "fight-chicken",
      },
      START,
    ).state;

    expect(state.activeActivity?.combatStyle).toBe("controlled");
  });

  it("rejects combat styles for gathering activities", () => {
    expect(() =>
      executeTestCommand(
        createTestGame(),
        {
          type: "START_ACTIVITY",
          nodeId: "test-forest",
          activityId: "chop-birch",
          combatStyle: "aggressive",
        },
        START,
      ),
    ).toThrow(/only be used for combat/);
  });
});
