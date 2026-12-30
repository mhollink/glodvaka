import type {
  ActivityDefinition,
  Equipment,
  GatheringActivityDefinition,
  ItemDefinition,
} from "@glodvaka/domain";

const TOOL_TIER_SPEED_MULTIPLIER = 1.1;

function getEquippedToolForActivity(
  activity: GatheringActivityDefinition,
  equipment: Equipment,
) {
  switch (activity.skillId) {
    case "woodcutting":
      return equipment.hatchet;
    case "mining":
      return equipment.pickaxe;
    case "fishing":
      return equipment["fishing-rod"];
    default:
      return undefined;
  }
}

export function getGatheringSpeedMultiplier(
  activity: ActivityDefinition,
  equipment: Equipment,
  items: Readonly<Record<string, ItemDefinition>>,
): number {
  if (activity.kind !== "gathering") return 1;
  const toolId = getEquippedToolForActivity(activity, equipment);

  if (!toolId) return 1;
  const tool = items[toolId]?.equipment;

  if (tool?.kind !== "tool") return 1;
  return TOOL_TIER_SPEED_MULTIPLIER ** tool.tier;
}

export function getEffectiveActivityDuration(
  activity: Exclude<ActivityDefinition, { kind: "combat" }>,
  equipment: Equipment,
  items: Readonly<Record<string, ItemDefinition>>,
): number {
  const multiplier = getGatheringSpeedMultiplier(activity, equipment, items);

  return Math.max(1, Math.round(activity.durationMs / multiplier));
}

export function getToolSpeedMultiplier(tier: number): number {
  return TOOL_TIER_SPEED_MULTIPLIER ** tier;
}
