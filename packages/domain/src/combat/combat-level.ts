import type { CombatStats } from "./combat-stats";

export function getCombatLevel(combat: CombatStats): number {
  const { maxHitpoints, maxHit, accuracy, attackIntervalMs, defense } = combat;

  const averageDefense = (defense.melee + defense.ranged + defense.magic) / 3;
  const dps = ((maxHit + 1) / 2) * accuracy * (1_000 / attackIntervalMs);
  const effectiveHitpoints = Math.max(
    0,
    maxHitpoints * (1 + averageDefense / 100),
  );
  const difficulty = 10 * Math.sqrt((dps * effectiveHitpoints) / 2);

  return Math.max(1, Math.round(difficulty));
}
