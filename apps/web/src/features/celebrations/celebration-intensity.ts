import type { LevelChanges } from "@/game";

export type CelebrationIntensity =
  | "normal"
  | "notable"
  | "major"
  | "epic"
  | "legendary";

const MILESTONES = [
  { level: 99, intensity: "legendary" },
  { level: 75, intensity: "epic" },
  { level: 50, intensity: "major" },
  { level: 25, intensity: "notable" },
] as const satisfies readonly {
  level: number;
  intensity: CelebrationIntensity;
}[];

export function getCelebrationIntensity(
  changes: LevelChanges,
): CelebrationIntensity {
  for (const milestone of MILESTONES) {
    const reached = Object.values(changes).some(
      (change) =>
        change &&
        change.previousLevel < milestone.level &&
        change.currentLevel >= milestone.level,
    );

    if (reached) {
      return milestone.intensity;
    }
  }

  return "normal";
}
