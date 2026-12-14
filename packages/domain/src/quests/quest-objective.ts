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
  /** With an NPC, this is a dialogue handover; otherwise consumed at quest completion. */
  readonly npcId?: string;
}

export interface KillMonstersObjectiveDefinition
  extends BaseQuestObjectiveDefinition {
  readonly kind: "kill-monsters";
  readonly monsterId: string;
  readonly quantity: number;
}

export interface SpeakToNpcObjectiveDefinition
  extends BaseQuestObjectiveDefinition {
  readonly kind: "speak-to-npc";
  readonly npcId: string;
}

export type QuestObjectiveDefinition =
  | ActivityItemObjectiveDefinition
  | DeliveryObjectiveDefinition
  | KillMonstersObjectiveDefinition
  | SpeakToNpcObjectiveDefinition;
