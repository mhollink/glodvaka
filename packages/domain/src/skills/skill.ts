import type { IconDefinition } from "../common/icon-definition";

export type SkillId = string;
export type SkillCategory = "gathering" | "production" | "combat" | "support";

export interface SkillDefinition {
  readonly id: SkillId;
  readonly name: string;
  readonly category: SkillCategory;
  readonly initialLevel?: number;
  readonly icon?: IconDefinition;
}
