import {
  type Character,
  type CombatStats,
  type CombatStyle,
  type ItemDefinition,
  levelForSkill,
  maxHitpointsForCharacter,
} from "@runemark/domain";
import { applyCombatStyle } from "./apply-combat-style";

export function getPlayerCombatStats(
  character: Character,
  items: Readonly<Record<string, ItemDefinition>>,
  style?: CombatStyle,
): CombatStats {
  const weaponId = character.equipment["main-hand"];
  const weapon = weaponId ? items[weaponId]?.equipment : undefined;

  const attack = levelForSkill(character.skills, "attack");
  const strength = levelForSkill(character.skills, "strength");

  const defenseLevel = levelForSkill(character.skills, "defense");
  const baseDefense = Math.floor((defenseLevel - 1) / 5) * 2;
  const defense = {
    melee: baseDefense,
    ranged: baseDefense,
    magic: baseDefense,
  };

  let maxHit = 2 + Math.floor((strength - 1) / 5);
  let accuracy = 0.8 + Math.floor((attack - 1) / 5) * 0.01;

  for (const itemId of Object.values(character.equipment)) {
    if (!itemId) continue;

    const equipment = items[itemId]?.equipment;

    if (!equipment || equipment.kind === "tool") {
      continue;
    }

    const bonuses = equipment.bonuses;

    maxHit += bonuses?.maxHit ?? 0;
    accuracy += bonuses?.accuracy ?? 0;

    defense.melee += bonuses?.defense?.melee ?? 0;
    defense.ranged += bonuses?.defense?.ranged ?? 0;
    defense.magic += bonuses?.defense?.magic ?? 0;
  }

  const stats = {
    maxHitpoints: maxHitpointsForCharacter(character),
    attackType: weapon?.kind === "weapon" ? weapon.attackType : "melee",
    attackIntervalMs:
      weapon?.kind === "weapon" ? weapon.attackIntervalMs : 2_500,
    maxHit: Math.max(1, maxHit),
    accuracy: Math.max(0, Math.min(1, accuracy)),
    defense,
  };

  return style ? applyCombatStyle(stats, style) : stats;
}
