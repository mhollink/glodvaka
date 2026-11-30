import type { ActivitySession, GameSave } from "@glodvaka/domain";
import type { GameCommand, SimulationResult } from "@glodvaka/engine";

export const ANALYTICS_EVENT_NAMES = [
  "screen_viewed",
  "activity_started",
  "activity_ended",
  "activity_progressed",
  "offline_progress_applied",
  "player_defeated",
  "travel_started",
  "region_entered",
] as const;

export type ActivitySource = "skills" | "map" | "list" | "unknown";

export interface AnalyticsEvent {
  readonly name: (typeof ANALYTICS_EVENT_NAMES)[number];
  readonly properties: Record<string, string | number | boolean | undefined>;
}

export interface AnalyticsSink {
  readonly enabled: () => boolean;
  readonly capture: (event: AnalyticsEvent) => void;
  readonly regionForNode?: (nodeId: string) => string | undefined;
}

export function activityProperties(session: ActivitySession) {
  return {
    activityId: session.activityId,
    nodeId: session.nodeId,
    combatStyle: session.combatStyle,
    foodConfigured: session.combatStyle
      ? session.food !== undefined
      : undefined,
  };
}

export function simulationEvents(result: SimulationResult): AnalyticsEvent[] {
  return result.events.flatMap((event): AnalyticsEvent[] => {
    const properties = {
      activityId: event.activityId,
      nodeId: event.nodeId,
    };

    if (event.type === "PLAYER_DEFEATED") {
      return [
        {
          name: "player_defeated",
          properties: { ...properties, monsterId: event.monsterId },
        },
        {
          name: "activity_ended",
          properties: { ...properties, reason: "defeated" },
        },
      ];
    }

    return [
      {
        name: "activity_ended",
        properties: {
          ...properties,
          reason: "blocked",
          blockReason: event.reason,
        },
      },
    ];
  });
}

export function commandEvents(
  before: GameSave,
  command: GameCommand,
  result: SimulationResult,
  source: ActivitySource = "unknown",
): AnalyticsEvent[] {
  const events = simulationEvents(result);

  // The engine advances to the command timestamp before executing the command.
  // If the player dies during that advance, the command is not executed.
  if (result.events.some((event) => event.type === "PLAYER_DEFEATED")) {
    return events;
  }

  const previous = before.activeActivity;
  const next = result.state.activeActivity;
  const started =
    command.type === "START_ACTIVITY" &&
    next?.status === "running" &&
    next.activityId === command.activityId &&
    next.nodeId === command.nodeId;

  const ended =
    previous?.status === "running" &&
    (started || !next || next.status !== "running");

  if (
    ended &&
    previous &&
    !events.some((event) => event.name === "activity_ended")
  ) {
    events.push({
      name: "activity_ended",
      properties: {
        ...activityProperties(previous),
        reason: started
          ? "replaced"
          : command.type === "TRAVEL"
            ? "travel"
            : "stopped",
      },
    });
  }

  if (started && next) {
    events.push({
      name: "activity_started",
      properties: { ...activityProperties(next), source },
    });
  }

  if (
    command.type === "TRAVEL" &&
    result.state.standaloneTravel?.destinationId === command.nodeId &&
    before.standaloneTravel?.destinationId !== command.nodeId
  ) {
    events.push({
      name: "travel_started",
      properties: { nodeId: command.nodeId },
    });
  }

  return events;
}
