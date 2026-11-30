import { experienceForLevel, MAX_SKILL_LEVEL } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame } from "@/test/fixtures/test-game";
import { createSimulationResult } from "@/test/fixtures/test-simulation";
import { createOfflineReport } from "./offline-report";
import { MIN_OFFLINE_DURATION_MS } from "./runtime-config";

describe("Offline report", () => {
  it("ignores short periods of inactivity", () => {
    const result = createSimulationResult(createTestGame(), {
      completedActions: 5,
    });

    expect(
      createOfflineReport(
        result,
        MIN_OFFLINE_DURATION_MS - 1,
        createTestGame().character.skills,
      ),
    ).toBeNull();
  });

  it("ignores periods without progress", () => {
    const result = createSimulationResult(createTestGame());

    expect(
      createOfflineReport(result, 60_000, createTestGame().character.skills),
    ).toBeNull();
  });

  it("reports completed actions", () => {
    const result = createSimulationResult(createTestGame(), {
      completedActions: 10,
    });

    expect(
      createOfflineReport(result, 60_000, createTestGame().character.skills),
    ).toEqual({
      elapsedMs: 60_000,
      summary: result.summary,
      levelChanges: {},
      events: [],
    });
  });

  it("reports currency rewards", () => {
    const result = createSimulationResult(createTestGame(), {
      coinsGained: 25,
    });

    expect(
      createOfflineReport(result, 60_000, createTestGame().character.skills)
        ?.summary.coinsGained,
    ).toBe(25);
  });

  it("reports bank trips", () => {
    const result = createSimulationResult(createTestGame(), {
      bankTrips: 2,
    });

    expect(
      createOfflineReport(result, 60_000, createTestGame().character.skills)
        ?.summary.bankTrips,
    ).toBe(2);
  });

  it("reports experience gains", () => {
    const result = createSimulationResult(createTestGame(), {
      experienceGained: {
        mining: 100,
      },
    });

    expect(
      createOfflineReport(result, 60_000, createTestGame().character.skills)
        ?.summary.experienceGained,
    ).toEqual({
      mining: 100,
    });
  });

  it("reports blocking events", () => {
    const result = {
      ...createSimulationResult(createTestGame()),

      events: [
        {
          type: "ACTIVITY_BLOCKED",
          nodeId: "test-mine",
          activityId: "mine-copper",
          timestamp: 100_000,
          reason: "BANK_UNAVAILABLE",
        } as const,
      ],
    };

    expect(
      createOfflineReport(result, 60_000, createTestGame().character.skills)
        ?.events,
    ).toEqual(result.events);
  });
});

describe("Offline level progression", () => {
  it.each([
    {
      name: "gains a single level",
      previousExperience: experienceForLevel(10),
      currentExperience: experienceForLevel(11),
      expected: {
        mining: {
          previousLevel: 10,
          currentLevel: 11,
        },
      },
    },
    {
      name: "gains multiple levels",
      previousExperience: experienceForLevel(10),
      currentExperience: experienceForLevel(15),
      expected: {
        mining: {
          previousLevel: 10,
          currentLevel: 15,
        },
      },
    },
    {
      name: "gains experience without levelling",
      previousExperience: experienceForLevel(10),
      currentExperience: experienceForLevel(11) - 1,
      expected: {},
    },
    {
      name: "reaches the maximum level",
      previousExperience: experienceForLevel(MAX_SKILL_LEVEL - 1),
      currentExperience: experienceForLevel(MAX_SKILL_LEVEL) + 100,
      expected: {
        mining: {
          previousLevel: MAX_SKILL_LEVEL - 1,
          currentLevel: MAX_SKILL_LEVEL,
        },
      },
    },
    {
      name: "gains experience beyond the maximum level",
      previousExperience: experienceForLevel(MAX_SKILL_LEVEL),
      currentExperience: experienceForLevel(MAX_SKILL_LEVEL) + 100,
      expected: {},
    },
  ])("$name", ({ previousExperience, currentExperience, expected }) => {
    const game = createTestGame();

    const previousSkills = {
      ...game.character.skills,
      mining: previousExperience,
    };

    const result = createSimulationResult(
      {
        ...game,
        character: {
          ...game.character,
          skills: {
            ...previousSkills,
            mining: currentExperience,
          },
        },
      },
      {
        experienceGained: {
          mining: currentExperience - previousExperience,
        },
      },
    );

    const report = createOfflineReport(result, 60_000, previousSkills);

    expect(report?.levelChanges).toEqual(expected);
  });

  it("reports death regardless of the offline duration", () => {
    const game = createTestGame();

    const result = {
      ...createSimulationResult(game),
      events: [
        {
          type: "PLAYER_DEFEATED",
          nodeId: "test-farm",
          activityId: "fight-monster",
          monsterId: "test-monster",
          respawnLocationId: "test-town",
          timestamp: game.lastSimulatedAt,
        } as const,
      ],
    };

    const report = createOfflineReport(result, 1_000, game.character.skills);

    expect(report?.events).toEqual(result.events);
  });
});
