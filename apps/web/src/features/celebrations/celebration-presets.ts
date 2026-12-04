import type { CelebrationIntensity } from "./celebration-intensity";

interface CelebrationPreset {
  readonly count: number;
  readonly duration: number;
  readonly glow: number;
  readonly radialFraction: number;
  readonly shockwave: boolean;
  readonly title: string;
}

export const CELEBRATION_PRESETS = {
  normal: {
    count: 100,
    duration: 1.6,
    glow: 0,
    radialFraction: 0,
    shockwave: false,
    title: "Level up",
  },
  notable: {
    count: 120,
    duration: 2.4,
    glow: 0.1,
    radialFraction: 0,
    shockwave: false,
    title: "The awakening",
  },
  major: {
    count: 200,
    duration: 3.2,
    glow: 0.16,
    radialFraction: 0.2,
    shockwave: false,
    title: "The growing flame",
  },
  epic: {
    count: 300,
    duration: 4.2,
    glow: 0.22,
    radialFraction: 0.35,
    shockwave: true,
    title: "The blazing hearth",
  },
  legendary: {
    count: 560,
    duration: 6,
    glow: 0.3,
    radialFraction: 0.45,
    shockwave: true,
    title: "Mastery achieved",
  },
} as const satisfies Record<CelebrationIntensity, CelebrationPreset>;

const PRIORITY = {
  normal: 0,
  notable: 1,
  major: 2,
  epic: 3,
  legendary: 4,
} satisfies Record<CelebrationIntensity, number>;

export function canReplaceCelebration(
  current: CelebrationIntensity,
  incoming: CelebrationIntensity,
): boolean {
  return PRIORITY[incoming] >= PRIORITY[current];
}
