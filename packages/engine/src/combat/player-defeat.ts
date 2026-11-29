import {
  type CombatActivityDefinition,
  type MonsterDefinition,
  maxHitpointsForCharacter,
} from "@runemark/domain";
import type { ActivityRuntime } from "../activities/shared/activity-runtime";

export function defeatPlayer(
  runtime: ActivityRuntime<CombatActivityDefinition>,
  monster: MonsterDefinition,
): void {
  const { character, content } = runtime;

  const recoveryLocation = content.locations[content.respawnLocationId];

  if (!recoveryLocation) {
    throw new Error(`Unknown recovery location: ${content.respawnLocationId}`);
  }

  runtime.events.push({
    type: "PLAYER_DEFEATED",
    nodeId: character.nodeId,
    activityId: runtime.activity.id,
    monsterId: monster.id,
    timestamp: runtime.cursor,
    respawnLocationId: recoveryLocation.id,
  });

  runtime.character = {
    ...character,
    nodeId: recoveryLocation.id,
    locationId: recoveryLocation.id,
    currentHitpoints: maxHitpointsForCharacter(character),
  };

  runtime.terminated = true;
}
