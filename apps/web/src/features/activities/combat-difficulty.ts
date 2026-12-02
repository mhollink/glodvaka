export type CombatDifficulty = "easy" | "moderate" | "hard";

export function getCombatDifficulty(
  playerLevel: number,
  monsterLevel: number,
): CombatDifficulty {
  const difference = monsterLevel - playerLevel;

  if (difference <= -5) return "easy";
  if (difference >= 5) return "hard";

  return "moderate";
}
