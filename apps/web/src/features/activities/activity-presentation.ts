import { gameContent } from "@glodvaka/content";
import type {
  ActivityDefinition,
  ActivitySession,
  Equipment,
} from "@glodvaka/domain";
import {
  BANKING_DURATION_MS,
  getEffectiveActivityDuration,
} from "@glodvaka/engine";

export interface ActivityPresentation {
  readonly label: string;
  readonly progress: number | null;
  readonly remainingMs: number | null;
}

function getPhaseDuration(
  session: ActivitySession,
  activity: ActivityDefinition | undefined,
  equipment: Equipment,
): number | undefined {
  switch (session.phase) {
    case "banking":
      return BANKING_DURATION_MS;

    case "travel-to-bank":
    case "travel-to-activity":
      return session.travel?.legs[session.travel.index]?.durationMs;

    case "working":
      return activity && activity.kind !== "combat"
        ? getEffectiveActivityDuration(activity, equipment, gameContent.items)
        : undefined;
  }
}

function getPhaseLabel(
  session: ActivitySession,
  activity: ActivityDefinition | undefined,
): string {
  switch (session.phase) {
    case "banking":
      return "Banking resources";

    case "travel-to-bank":
      return "Traveling to bank";

    case "travel-to-activity":
      return "Traveling to activity";

    case "working":
      switch (activity?.kind) {
        case "gathering":
          return "Gathering";
        case "production":
          return "Producing";
        case "combat":
          return "Fighting";
        default:
          return "Working";
      }
  }
}

export function getActivityPresentation(
  session: ActivitySession,
  activity: ActivityDefinition | undefined,
  equipment: Equipment = {},
): ActivityPresentation {
  if (session.status === "blocked") {
    return {
      label: "Blocked",
      progress: null,
      remainingMs: null,
    };
  }

  const duration = getPhaseDuration(session, activity, equipment);
  const label = getPhaseLabel(session, activity);

  if (duration === undefined || duration <= 0) {
    return {
      label,
      progress: null,
      remainingMs: null,
    };
  }

  return {
    label,
    progress: Math.max(0, Math.min(100, (session.elapsedMs / duration) * 100)),
    remainingMs: Math.max(0, duration - session.elapsedMs),
  };
}
