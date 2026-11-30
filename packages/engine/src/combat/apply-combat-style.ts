import {
  type CombatStats,
  type CombatStyle,
  combatStyleDefinitions,
} from "@glodvaka/domain";

export function applyCombatStyle(
  stats: CombatStats,
  style: CombatStyle,
): CombatStats {
  const { modifier, multiplier } = combatStyleDefinitions[style];

  switch (modifier) {
    case "accuracy":
      return {
        ...stats,
        accuracy: Math.min(1, stats.accuracy * multiplier),
      };

    case "maxHit":
      return {
        ...stats,
        maxHit: stats.maxHit * multiplier,
      };

    case "defense":
      return {
        ...stats,
        defense: {
          melee: increaseDefense(stats.defense.melee, multiplier),
          ranged: increaseDefense(stats.defense.ranged, multiplier),
          magic: increaseDefense(stats.defense.magic, multiplier),
        },
      };
  }
}

function increaseDefense(defense: number, multiplier: number): number {
  return defense > 0 ? defense * multiplier : defense;
}
