import type { ItemId } from "../items/item-definition";
import type { RequirementDefinition } from "../progression/requirement-definition";

export interface BackpackUpgradeDefinition {
  readonly capacity: number;
  readonly price: number;
  readonly requirements?: readonly RequirementDefinition[];
}

export interface BackpackUpgradeServiceDefinition {
  readonly requirements?: readonly RequirementDefinition[];
  readonly tiers: readonly BackpackUpgradeDefinition[];
}

export interface MerchantDefinition {
  readonly id: string;
  readonly npcId: string;
  readonly buys: readonly ItemId[];
  readonly sells: readonly ItemId[];
  readonly requirements?: readonly RequirementDefinition[];
  readonly backpackUpgrades?: BackpackUpgradeServiceDefinition;
}

export type MerchantId = MerchantDefinition["id"];
