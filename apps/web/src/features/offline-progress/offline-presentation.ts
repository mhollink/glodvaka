import type { GameContent } from "@runemark/content";
import type { ActivityBlockedEvent, GameEvent } from "@runemark/engine";

export interface ReportEntry {
  readonly id: string;
  readonly name: string;
  readonly quantity: number;
}

export function getReportEntries(
  quantities: Readonly<Record<string, number>>,
  definitions: Readonly<Record<string, { readonly name: string }>>,
): readonly ReportEntry[] {
  return Object.entries(quantities)
    .filter(([, quantity]) => quantity > 0)
    .map(([id, quantity]) => ({
      id,
      name: definitions[id]?.name ?? id,
      quantity,
    }))
    .sort(
      (first, second) =>
        first.name.localeCompare(second.name) ||
        first.id.localeCompare(second.id),
    );
}

const blockedReasons: Readonly<Record<ActivityBlockedEvent["reason"], string>> =
  {
    INVENTORY_FULL: "Your backpack was full and could not receive more items.",
    BANK_UNAVAILABLE: "No accessible bank could be reached.",
    INSUFFICIENT_MATERIALS: "You ran out of the required materials.",
    OUT_OF_FOOD: "You ran out of the selected food in your bank.",
  };

export function describeGameEvent(
  event: GameEvent,
  content: GameContent,
): string {
  const location =
    content.locations[event.nodeId] ?? content.sites[event.nodeId];

  const locationName = location?.name ?? event.nodeId;

  if (event.type === "PLAYER_DEFEATED") {
    const monster = content.monsters[event.monsterId];
    const recoveryLocation = content.locations[event.respawnLocationId];
    const monsterName = monster?.name ?? event.monsterId;
    const recoveryName = recoveryLocation?.name ?? event.respawnLocationId;

    return `You were defeated by ${monsterName} at ${locationName} and recovered in ${recoveryName}. Your combat activity has ended.`;
  }

  const activity =
    content.activities[event.activityId]?.name ?? event.activityId;

  return `${activity} at ${locationName} was interrupted. ${blockedReasons[event.reason]}`;
}
