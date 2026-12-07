import type { ItemQuantity } from "../items/item-quantity";

interface BaseQuestObjectiveDefinition {
  readonly id: string;
  readonly description: string;
}

export interface ActivityItemObjectiveDefinition
  extends BaseQuestObjectiveDefinition {
  readonly kind: "gather-items" | "produce-items";
  readonly activityId: string;
  readonly nodeId?: string;
  readonly itemId: string;
  readonly quantity: number;
}

export interface DeliveryObjectiveDefinition
  extends BaseQuestObjectiveDefinition {
  readonly kind: "deliver-items";
  readonly items: readonly ItemQuantity[];
}

export type QuestObjectiveDefinition =
  | ActivityItemObjectiveDefinition
  | DeliveryObjectiveDefinition;
