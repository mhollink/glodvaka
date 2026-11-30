import type { ActivitySession } from "@glodvaka/domain";
import { describe, expect, it, vi } from "vitest";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { createSimulationResult } from "@/test/fixtures/test-simulation";
import type { AnalyticsEvent } from "./events";
import { createRuntimeAnalytics } from "./runtime-analytics";

const activity: ActivitySession = {
  activityId: "test-mining",
  nodeId: "test-mine",
  phase: "working",
  status: "running",
  elapsedMs: 0,
  travel: null,
};

function setup() {
  const events: AnalyticsEvent[] = [];
  const enabled = vi.fn(() => true);
  const analytics = createRuntimeAnalytics({
    enabled,
    capture: (event) => events.push(event),
    regionForNode: (nodeId) =>
      nodeId === "test-town" ? "region-a" : "region-b",
  });
  return { analytics, events, enabled };
}

describe("runtime analytics", () => {
  it("counts idle returns even without activity progress", () => {
    const { analytics, events } = setup();
    const before = createTestGame();
    analytics.advance(
      before,
      createSimulationResult({
        ...before,
        lastSimulatedAt: TEST_TIMESTAMP + 60_000,
      }),
      "load",
    );

    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      name: "offline_progress_applied",
      properties: {
        awaySeconds: 60,
        simulatedSeconds: 60,
        hadActiveActivity: false,
        completedActions: 0,
      },
    });
  });

  it("distinguishes time away from the simulated interval", () => {
    const { analytics, events } = setup();
    const before = createTestGame();
    analytics.advance(
      before,
      createSimulationResult({
        ...before,
        lastSimulatedAt: TEST_TIMESTAMP + 60_000,
      }),
      "load",
      TEST_TIMESTAMP + 120_000,
    );

    expect(events[0]).toMatchObject({
      properties: { awaySeconds: 120, simulatedSeconds: 60 },
    });
  });

  it("does not count short resumes as offline returns", () => {
    const { analytics, events } = setup();
    const before = createTestGame();
    analytics.advance(
      before,
      createSimulationResult({
        ...before,
        lastSimulatedAt: TEST_TIMESTAMP + 1000,
      }),
      "resume",
    );
    expect(events).toEqual([]);
  });

  it("aggregates tick progress and flushes once", () => {
    const { analytics, events } = setup();
    let before = { ...createTestGame(), activeActivity: activity };

    for (let i = 1; i <= 3; i++) {
      const after = { ...before, lastSimulatedAt: TEST_TIMESTAMP + i * 1000 };
      analytics.advance(
        before,
        createSimulationResult(after, { completedActions: 1 }),
      );
      before = after;
    }

    expect(events).toEqual([]);
    analytics.flush();
    analytics.flush();
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      name: "activity_progressed",
      properties: { completedActions: 3, selectedSeconds: 3, offline: false },
    });
  });

  it("flushes progress after five minutes", () => {
    const { analytics, events } = setup();
    const before = { ...createTestGame(), activeActivity: activity };
    analytics.advance(
      before,
      createSimulationResult(
        { ...before, lastSimulatedAt: TEST_TIMESTAMP + 300_000 },
        { completedActions: 10 },
      ),
    );
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      name: "activity_progressed",
      properties: { selectedSeconds: 300, completedActions: 10 },
    });
  });

  it("keeps offline progress separate from online progress", () => {
    const { analytics, events } = setup();
    const before = { ...createTestGame(), activeActivity: activity };
    const middle = { ...before, lastSimulatedAt: TEST_TIMESTAMP + 1000 };
    analytics.advance(
      before,
      createSimulationResult(middle, { completedActions: 1 }),
    );
    analytics.advance(
      middle,
      createSimulationResult(
        { ...middle, lastSimulatedAt: TEST_TIMESTAMP + 61_000 },
        { completedActions: 10 },
      ),
      "resume",
    );

    expect(events).toMatchObject([
      {
        name: "activity_progressed",
        properties: { offline: false, completedActions: 1 },
      },
      {
        name: "activity_progressed",
        properties: { offline: true, completedActions: 10 },
      },
      {
        name: "offline_progress_applied",
        properties: { awaySeconds: 60, completedActions: 10 },
      },
    ]);
  });

  it("records the source of a successful activity start", () => {
    const { analytics, events } = setup();
    const before = createTestGame();
    analytics.command(
      before,
      {
        type: "START_ACTIVITY",
        nodeId: activity.nodeId,
        activityId: activity.activityId,
      },
      createSimulationResult({ ...before, activeActivity: activity }),
      "map",
    );
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      name: "activity_started",
      properties: { source: "map", activityId: activity.activityId },
    });
  });

  it("attributes progress before a switch to the previous activity", () => {
    const { analytics, events } = setup();
    const before = { ...createTestGame(), activeActivity: activity };
    const next = { ...activity, activityId: "test-woodcutting" };
    analytics.command(
      before,
      {
        type: "START_ACTIVITY",
        nodeId: next.nodeId,
        activityId: next.activityId,
      },
      createSimulationResult(
        {
          ...before,
          activeActivity: next,
          lastSimulatedAt: TEST_TIMESTAMP + 1000,
        },
        { completedActions: 2 },
      ),
      "skills",
    );
    expect(events).toMatchObject([
      {
        name: "activity_progressed",
        properties: { activityId: activity.activityId, completedActions: 2 },
      },
      {
        name: "activity_ended",
        properties: { activityId: activity.activityId, reason: "replaced" },
      },
      {
        name: "activity_started",
        properties: { activityId: next.activityId, source: "skills" },
      },
    ]);
  });

  it("does not report a new start when a pre-command defeat prevents it", () => {
    const { analytics, events } = setup();
    const before = { ...createTestGame(), activeActivity: activity };
    const until = TEST_TIMESTAMP + 60_000;
    const result = {
      ...createSimulationResult({
        ...before,
        activeActivity: null,
        lastSimulatedAt: until,
      }),
      events: [
        {
          type: "PLAYER_DEFEATED" as const,
          activityId: activity.activityId,
          nodeId: activity.nodeId,
          timestamp: TEST_TIMESTAMP + 1000,
          monsterId: "test-monster",
          respawnLocationId: "test-town",
        },
      ],
    };
    analytics.command(
      before,
      {
        type: "START_ACTIVITY",
        nodeId: activity.nodeId,
        activityId: "another-activity",
      },
      result,
      "skills",
    );
    expect(events).toMatchObject([
      { name: "activity_progressed", properties: { selectedSeconds: 1 } },
      { name: "player_defeated", properties: { monsterId: "test-monster" } },
      { name: "activity_ended", properties: { reason: "defeated" } },
    ]);
  });

  it("reports a blocked activity once", () => {
    const { analytics, events } = setup();
    const before = { ...createTestGame(), activeActivity: activity };
    const after = {
      ...before,
      activeActivity: { ...activity, status: "blocked" as const },
      lastSimulatedAt: TEST_TIMESTAMP + 1000,
    };
    analytics.advance(before, {
      ...createSimulationResult(after),
      events: [
        {
          type: "ACTIVITY_BLOCKED",
          activityId: activity.activityId,
          nodeId: activity.nodeId,
          timestamp: after.lastSimulatedAt,
          reason: "INSUFFICIENT_MATERIALS",
        },
      ],
    });
    analytics.advance(
      after,
      createSimulationResult({
        ...after,
        lastSimulatedAt: after.lastSimulatedAt + 1000,
      }),
    );
    expect(
      events.filter((event) => event.name === "activity_ended"),
    ).toMatchObject([
      {
        properties: {
          reason: "blocked",
          blockReason: "INSUFFICIENT_MATERIALS",
        },
      },
    ]);
  });

  it("reports an observed region transition", () => {
    const { analytics, events } = setup();
    const before = createTestGame();
    analytics.advance(
      before,
      createSimulationResult({
        ...before,
        character: { ...before.character, nodeId: "another-node" },
        lastSimulatedAt: TEST_TIMESTAMP + 1000,
      }),
    );
    expect(events).toMatchObject([
      {
        name: "region_entered",
        properties: {
          previousRegionId: "region-a",
          regionId: "region-b",
          nodeId: "another-node",
        },
      },
    ]);
  });

  it("discards pending progress after opting out", () => {
    const { analytics, events, enabled } = setup();
    const before = { ...createTestGame(), activeActivity: activity };
    analytics.advance(
      before,
      createSimulationResult(
        { ...before, lastSimulatedAt: TEST_TIMESTAMP + 1000 },
        { completedActions: 1 },
      ),
    );
    enabled.mockReturnValue(false);
    analytics.flush();
    enabled.mockReturnValue(true);
    analytics.flush();
    expect(events).toEqual([]);
  });

  it("contains analytics failures", () => {
    const analytics = createRuntimeAnalytics({
      enabled: () => true,
      capture: () => {
        throw new Error("unavailable");
      },
    });
    const before = createTestGame();
    expect(() =>
      analytics.advance(
        before,
        createSimulationResult({
          ...before,
          lastSimulatedAt: TEST_TIMESTAMP + 60_000,
        }),
        "load",
      ),
    ).not.toThrow();
  });
});
