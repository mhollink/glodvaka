import type { ActivityDefinition, ActivitySession } from "@runemark/domain";
import { BANKING_DURATION_MS } from "@runemark/engine";
import { describe, expect, it } from "vitest";
import { getActivityPresentation } from "./activity-presentation";

const gatheringActivity = {
  id: "test-activity",
  name: "Test activity",
  kind: "gathering",
  skillId: "mining",
  durationMs: 8_000,
  experiencePerAction: 5,
  rewards: {
    kind: "nothing",
  },
} satisfies ActivityDefinition;

function createSession(
  overrides: Partial<ActivitySession> = {},
): ActivitySession {
  return {
    nodeId: "test-site",
    activityId: gatheringActivity.id,
    status: "running",
    phase: "working",
    elapsedMs: 0,
    travel: null,
    ...overrides,
  };
}

describe("Activity presentation", () => {
  it("calculates gathering progress", () => {
    const session = createSession({
      elapsedMs: 2_000,
    });

    expect(getActivityPresentation(session, gatheringActivity)).toEqual({
      label: "Gathering",
      progress: 25,
      remainingMs: 6_000,
    });
  });

  it("calculates banking progress", () => {
    const session = createSession({
      phase: "banking",
      elapsedMs: BANKING_DURATION_MS / 2,
    });

    expect(getActivityPresentation(session, gatheringActivity)).toEqual({
      label: "Banking resources",
      progress: 50,
      remainingMs: BANKING_DURATION_MS / 2,
    });
  });

  it("calculates progress for the current travel leg", () => {
    const session = createSession({
      phase: "travel-to-activity",
      elapsedMs: 2_000,
      travel: {
        index: 1,
        legs: [
          {
            routeId: "route-1",
            fromId: "town",
            toId: "crossroads",
            durationMs: 10_000,
          },
          {
            routeId: "route-2",
            fromId: "crossroads",
            toId: "mine",
            durationMs: 4_000,
          },
        ],
      },
    });

    expect(getActivityPresentation(session, gatheringActivity)).toEqual({
      label: "Traveling to activity",
      progress: 50,
      remainingMs: 2_000,
    });
  });

  it("does not display progress for blocked activities", () => {
    const session = createSession({
      status: "blocked",
    });

    expect(getActivityPresentation(session, gatheringActivity)).toEqual({
      label: "Blocked",
      progress: null,
      remainingMs: null,
    });
  });

  it("clamps completed progress to 100 percent", () => {
    const session = createSession({
      elapsedMs: 10_000,
    });

    expect(getActivityPresentation(session, gatheringActivity)).toMatchObject({
      progress: 100,
      remainingMs: 0,
    });
  });

  it("does not invent a combat action duration", () => {
    const combatActivity = {
      id: "fight-monster",
      name: "Fight monster",
      kind: "combat",
      monsterId: "test-monster",
    } satisfies ActivityDefinition;

    const session = createSession({
      activityId: combatActivity.id,
    });

    expect(getActivityPresentation(session, combatActivity)).toEqual({
      label: "Fighting",
      progress: null,
      remainingMs: null,
    });
  });
});
