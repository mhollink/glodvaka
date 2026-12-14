import type { ItemId } from "../items/item-definition";
import type { RequirementDefinition } from "../progression/requirement-definition";

export interface MerchantDefinition {
  readonly id: string;
  readonly npcId: string;
  readonly buys: readonly ItemId[];
  readonly sells: readonly ItemId[];
  readonly requirements?: readonly RequirementDefinition[];
}

export type MerchantId = MerchantDefinition["id"];
