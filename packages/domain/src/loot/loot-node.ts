import type { ItemId } from "../items/item-definition";
import type { ItemQuantity } from "../items/item-quantity";
import type { RequirementDefinition } from "../progression/requirement-definition";

/** Quest items are single acquisitions, even across different loot tables. */
export interface QuestItemLootNode {
  readonly kind: "quest-item";
  readonly itemId: ItemId;
  readonly oneIn: number;
  readonly requirements: readonly RequirementDefinition[];
}

export function questItemReceivedFlag(itemId: ItemId): string {
  return `quest-loot:${itemId}`;
}

export type LootNode =
  | QuestItemLootNode
  | { readonly kind: "nothing" }
  | {
      readonly kind: "currency";
      readonly amount: number;
    }
  | {
      readonly kind: "fixed";
      readonly drops: readonly ItemQuantity[];
    }
  | {
      readonly kind: "table";
      readonly tableId: string;
    }
  | {
      readonly kind: "conditional";
      readonly oneIn: number;
      readonly success: LootNode;
      readonly failure: LootNode;
    }
  | {
      readonly kind: "weighted";
      readonly entries: readonly {
        readonly weight: number;
        readonly reward: LootNode;
      }[];
    }
  | {
      readonly kind: "all";
      readonly rewards: readonly LootNode[];
    };
