export const COMBAT_STYLES = ["controlled", "aggressive", "defensive"] as const;

export type CombatStyle = (typeof COMBAT_STYLES)[number];

export type CombatTrainingSkill = "attack" | "strength" | "defense";

export interface CombatStyleDefinition {
  readonly name: string;
  readonly skillId: CombatTrainingSkill;
  readonly modifier: "accuracy" | "maxHit" | "defense";
  readonly multiplier: number;
}

export const DEFAULT_COMBAT_STYLE: CombatStyle = "controlled";

export const combatStyleDefinitions: Readonly<
  Record<CombatStyle, CombatStyleDefinition>
> = {
  controlled: {
    name: "Controlled",
    skillId: "attack",
    modifier: "accuracy",
    multiplier: 1.05,
  },
  aggressive: {
    name: "Aggressive",
    skillId: "strength",
    modifier: "maxHit",
    multiplier: 1.05,
  },
  defensive: {
    name: "Defensive",
    skillId: "defense",
    modifier: "defense",
    multiplier: 1.05,
  },
};

export function isCombatStyle(value: unknown): value is CombatStyle {
  return (
    typeof value === "string" && Object.hasOwn(combatStyleDefinitions, value)
  );
}
