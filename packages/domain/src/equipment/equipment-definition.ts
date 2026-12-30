import type { AttackType } from "../combat/combat-stats";
import type { SkillId } from "../skills/skill";
import type { SkillRequirement } from "../skills/skill-requirement";

export const TOOL_TYPES = ["hatchet", "pickaxe", "fishing-rod"] as const;

export type ToolType = (typeof TOOL_TYPES)[number];

export const EQUIPMENT_SLOTS = [
  "head",
  "chest",
  "legs",
  "boots",
  "gloves",
  "ammo",
  "main-hand",
  "off-hand",
  "neck",
  "ring",
  ...TOOL_TYPES,
] as const;

export type EquipmentSlot = (typeof EQUIPMENT_SLOTS)[number];

export interface EquipmentBonuses {
  readonly maxHit?: number;
  readonly accuracy?: number;
  readonly defense?: Readonly<Partial<Record<AttackType, number>>>;
}

interface BaseEquipmentDefinition {
  readonly requirements?: readonly SkillRequirement[];
}

export interface WeaponEquipmentDefinition extends BaseEquipmentDefinition {
  readonly kind: "weapon";
  readonly slot: "main-hand";
  readonly hands: 1 | 2;
  readonly attackType: AttackType;
  readonly attackIntervalMs: number;
  readonly bonuses?: EquipmentBonuses;
}

export interface WearableEquipmentDefinition extends BaseEquipmentDefinition {
  readonly kind: "wearable";
  readonly slot: Exclude<EquipmentSlot, "main-hand" | "ammo" | ToolType>;
  readonly bonuses?: EquipmentBonuses;
}

export interface ToolEquipmentDefinition extends BaseEquipmentDefinition {
  readonly kind: "tool";
  readonly slot: ToolType;
  readonly skillId: SkillId;
  readonly tier: number;
}

export type EquipmentDefinition =
  | WeaponEquipmentDefinition
  | WearableEquipmentDefinition
  | ToolEquipmentDefinition;
