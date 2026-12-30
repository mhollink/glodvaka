import type { GameContent } from "@glodvaka/content";
import { type GameSave, SAVE_SCHEMA_VERSION } from "@glodvaka/domain";
import { isActivityAvailableAtNode } from "@glodvaka/engine";
import { isRecord } from "@/game/persistence/is-record.ts";
import { migrateGameSave } from "@/game/persistence/migration";

/** Existing unstacked slots must be merged before strict save validation. */
function consolidateStackableInventory(
  value: unknown,
  content: GameContent,
): unknown {
  if (!isRecord(value) || !isRecord(value.character)) return value;
  const character = value.character;
  if (!isRecord(character.backpack)) return value;
  const backpack = character.backpack;
  if (!Array.isArray(backpack.slots)) return value;

  const slots: Record<string, unknown>[] = [];
  const stackIndices = new Map<string, number>();
  let changed = false;

  for (const rawSlot of backpack.slots) {
    if (
      !isRecord(rawSlot) ||
      typeof rawSlot.itemId !== "string" ||
      typeof rawSlot.quantity !== "number" ||
      !Number.isSafeInteger(rawSlot.quantity) ||
      rawSlot.quantity <= 0
    )
      return value;

    const item = content.items[rawSlot.itemId];
    if (!item?.stackable) {
      slots.push(rawSlot);
      continue;
    }

    const index = stackIndices.get(rawSlot.itemId);
    if (index === undefined) {
      stackIndices.set(rawSlot.itemId, slots.length);
      slots.push(rawSlot);
      continue;
    }

    const existing = slots[index];
    if (!existing || typeof existing.quantity !== "number") return value;
    const total = existing.quantity + rawSlot.quantity;
    if (!Number.isSafeInteger(total)) return value;
    slots[index] = { ...existing, quantity: total };
    changed = true;
  }

  return changed
    ? {
        ...value,
        character: { ...character, backpack: { ...backpack, slots } },
      }
    : value;
}

function reconcileProgressionFlags(value: unknown): unknown {
  if (
    !isRecord(value) ||
    value.schemaVersion !== SAVE_SCHEMA_VERSION ||
    !isRecord(value.character)
  ) {
    return value;
  }

  const missingFlags = !Object.hasOwn(value, "progressionFlags");
  const missingQuests = !Object.hasOwn(value, "quests");
  if (!missingFlags && !missingQuests) return value;

  return {
    ...value,
    ...(missingFlags ? { progressionFlags: {} } : {}),
    ...(missingQuests ? { quests: {} } : {}),
  };
}

function isWorldNode(content: GameContent, nodeId: string): boolean {
  return (
    Object.hasOwn(content.locations, nodeId) ||
    Object.hasOwn(content.sites, nodeId)
  );
}

function hasBank(content: GameContent, nodeId: string): boolean {
  return content.locations[nodeId]?.facilities?.includes("bank") ?? false;
}

function hasObsoleteRoute(travel: unknown, content: GameContent): boolean {
  if (!isRecord(travel) || !Array.isArray(travel.legs)) {
    return false;
  }

  return travel.legs.some((leg: unknown) => {
    if (
      !isRecord(leg) ||
      typeof leg.routeId !== "string" ||
      typeof leg.fromId !== "string" ||
      typeof leg.toId !== "string" ||
      typeof leg.durationMs !== "number"
    ) {
      return false;
    }

    const route = content.routes[leg.routeId];

    if (!route) return true;

    const endpointsMatch =
      (route.fromId === leg.fromId && route.toId === leg.toId) ||
      (route.fromId === leg.toId && route.toId === leg.fromId);

    return !endpointsMatch || route.durationMs !== leg.durationMs;
  });
}

function travelDestination(travel: unknown): string | undefined {
  if (!isRecord(travel) || !Array.isArray(travel.legs)) {
    return undefined;
  }

  const lastLeg: unknown = travel.legs.at(-1);

  return isRecord(lastLeg) && typeof lastLeg.toId === "string"
    ? lastLeg.toId
    : undefined;
}

export function reconcileGameSave(
  value: unknown,
  content: GameContent,
): unknown {
  const migrated = migrateGameSave(value, content);
  const withProgressionFlags = reconcileProgressionFlags(migrated);
  const withConsolidatedInventory = consolidateStackableInventory(
    withProgressionFlags,
    content,
  );

  return reconcileOperationalSave(withConsolidatedInventory, content);
}

function reconcileOperationalSave(
  value: unknown,
  content: GameContent,
): unknown {
  if (!isRecord(value) || !isRecord(value.character)) {
    return value;
  }

  const session = value.activeActivity;
  const character = value.character;

  if (
    isRecord(session) &&
    typeof session.activityId === "string" &&
    typeof session.nodeId === "string" &&
    typeof character.nodeId === "string" &&
    value.standaloneTravel === undefined
  ) {
    const activity = content.activities[session.activityId];

    // Activity removed or no longer available at its node.
    if (
      !activity ||
      !isActivityAvailableAtNode(content, session.nodeId, activity)
    ) {
      return { ...value, activeActivity: null };
    }

    // The player is banking at a removed bank.
    if (session.phase === "banking" && !hasBank(content, character.nodeId)) {
      return { ...value, activeActivity: null };
    }

    // The destination bank has been removed.
    if (session.phase === "travel-to-bank") {
      const destination = travelDestination(session.travel);

      if (destination && !hasBank(content, destination)) {
        return { ...value, activeActivity: null };
      }
    }

    // A route has changed since the activity started.
    if (hasObsoleteRoute(session.travel, content)) {
      return { ...value, activeActivity: null };
    }

    // The action duration has been reduced.
    if (
      activity.kind !== "combat" &&
      session.phase === "working" &&
      typeof session.elapsedMs === "number" &&
      Number.isSafeInteger(session.elapsedMs) &&
      session.elapsedMs >= activity.durationMs
    ) {
      return {
        ...value,
        activeActivity: {
          ...session,
          elapsedMs: 0,
        },
      };
    }
  }

  const journey = value.standaloneTravel;

  if (
    session === null &&
    isRecord(journey) &&
    typeof journey.destinationId === "string" &&
    (!isWorldNode(content, journey.destinationId) ||
      hasObsoleteRoute(journey.travel, content))
  ) {
    const { standaloneTravel: _travel, ...remaining } = value;
    return remaining;
  }

  return value;
}

export type SaveRecoveryNotice =
  | {
      readonly kind: "activity-stopped";
      readonly activityId: string;
      readonly nodeId: string;
    }
  | {
      readonly kind: "travel-cancelled";
      readonly destinationId: string;
    };

export function getRecoveryNotice(
  previous: unknown,
  reconciled: GameSave,
): SaveRecoveryNotice | null {
  if (!isRecord(previous)) return null;

  const activity = previous.activeActivity;

  if (
    isRecord(activity) &&
    typeof activity.activityId === "string" &&
    typeof activity.nodeId === "string" &&
    reconciled.activeActivity === null
  ) {
    return {
      kind: "activity-stopped",
      activityId: activity.activityId,
      nodeId: activity.nodeId,
    };
  }

  const travel = previous.standaloneTravel;

  if (
    isRecord(travel) &&
    typeof travel.destinationId === "string" &&
    reconciled.standaloneTravel === undefined
  ) {
    return {
      kind: "travel-cancelled",
      destinationId: travel.destinationId,
    };
  }

  return null;
}
