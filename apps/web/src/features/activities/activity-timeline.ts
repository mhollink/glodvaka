import type { GameContent } from "@glodvaka/content";
import type { ActivityDefinition, ActivitySession } from "@glodvaka/domain";
import {
  findNearestBank,
  guaranteedDrops,
  routeDuration,
} from "@glodvaka/engine";

export type ActivityStageId =
  | "outbound"
  | "working"
  | "travel-to-bank"
  | "deposit"
  | "restock"
  | "return";

export interface ActivityStage {
  readonly id: ActivityStageId;
  readonly title: string;
  readonly description: string;
  readonly active: boolean;
}

const gatheringVerbs: Readonly<Record<string, string>> = {
  mining: "Mine",
  woodcutting: "Chop",
  fishing: "Fish",
  foraging: "Forage",
};

const productionVerbs: Readonly<Record<string, string>> = {
  cooking: "Cook",
  smithing: "Smith",
  woodworking: "Craft",
};

export function getNodeName(content: GameContent, nodeId: string): string {
  return (
    content.locations[nodeId]?.name ?? content.sites[nodeId]?.name ?? nodeId
  );
}

export function getActiveStage(
  session: ActivitySession,
): ActivityStageId | undefined {
  if (session.status === "blocked") return undefined;

  switch (session.phase) {
    case "working":
      return "working";

    case "banking":
      return "deposit";

    case "travel-to-bank":
      return "travel-to-bank";

    case "travel-to-activity":
      return session.hasStartedWork ? "return" : "outbound";
  }
}

function getBankName(
  content: GameContent,
  session: ActivitySession,
  currentNodeId: string,
): string {
  if (session.phase === "banking") {
    return getNodeName(content, currentNodeId);
  }

  if (session.phase === "travel-to-bank") {
    const destination = session.travel?.legs.at(-1)?.toId;

    if (destination) {
      return getNodeName(content, destination);
    }
  }

  if (session.phase === "travel-to-activity") {
    const origin = session.travel?.legs[0]?.fromId;

    if (origin && content.locations[origin]?.facilities?.includes("bank")) {
      return getNodeName(content, origin);
    }
  }

  const route = findNearestBank(content, session.nodeId);

  if (route === null) return "Nearest bank unavailable";

  const bankId = route.at(-1)?.toId ?? session.nodeId;

  return getNodeName(content, bankId);
}

function getWorkDescription(
  content: GameContent,
  activity: ActivityDefinition,
): string {
  if (activity.kind === "combat") {
    return content.monsters[activity.monsterId]?.name ?? activity.name;
  }

  const outputs =
    activity.kind === "production"
      ? activity.outputs
      : guaranteedDrops(activity.rewards, content);

  if (outputs.length === 1) {
    const output = outputs[0];

    if (output) {
      return content.items[output.itemId]?.name ?? output.itemId;
    }
  }

  return activity.name;
}

function getWorkTitle(activity: ActivityDefinition): string {
  switch (activity.kind) {
    case "combat":
      return "Fight";

    case "gathering":
      return gatheringVerbs[activity.skillId] ?? "Gather";

    case "production":
      return productionVerbs[activity.skillId] ?? "Produce";
  }
}

export function getActivityTimeline(
  content: GameContent,
  session: ActivitySession,
  activity: ActivityDefinition,
  currentNodeId: string,
): readonly ActivityStage[] {
  const activeStage = getActiveStage(session);

  const destination = getNodeName(content, session.nodeId);

  const bankName = getBankName(content, session, currentNodeId);

  const stages: Omit<ActivityStage, "active">[] = [
    {
      id: "outbound",
      title: "Travel",
      description: `to ${destination}`,
    },
    {
      id: "working",
      title: getWorkTitle(activity),
      description: getWorkDescription(content, activity),
    },
    {
      id: "travel-to-bank",
      title: "Travel",
      description: `to ${bankName}`,
    },
    {
      id: "deposit",
      title: "Deposit",
      description:
        activity.kind === "combat"
          ? "Loot"
          : activity.kind === "production"
            ? "Products"
            : "Resources",
    },
  ];

  if (activity.kind === "production") {
    stages.push({
      id: "restock",
      title: "Restock",
      description: "Materials",
    });
  }

  if (activity.kind === "combat" && session.food) {
    stages.push({
      id: "restock",
      title: "Restock",
      description: content.items[session.food.itemId]?.name ?? "Food",
    });
  }

  stages.push({
    id: "return",
    title: "Return",
    description: `to ${destination}`,
  });

  return stages.map((stage) => ({
    ...stage,
    active: stage.id === activeStage,
  }));
}

export function getJourneyProgress(session: ActivitySession): {
  readonly progress: number;
  readonly remainingMs: number;
} | null {
  const travel = session.travel;

  if (!travel || session.status === "blocked") {
    return null;
  }

  const total = routeDuration(travel.legs);

  if (total <= 0) return null;

  const remainingMs = Math.max(
    0,
    routeDuration(travel.legs.slice(travel.index)) - session.elapsedMs,
  );

  return {
    progress: Math.max(0, Math.min(100, ((total - remainingMs) / total) * 100)),
    remainingMs,
  };
}
