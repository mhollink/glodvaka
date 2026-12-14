import type { IconDefinition } from "../common/icon-definition";
import type { EquipmentDefinition } from "../equipment/equipment-definition";
import type { ConsumableDefinition } from "./consumable-definition";

export const ITEM_CATEGORIES = [
  "ore",
  "ingot",
  "log",
  "plank",
  "handle",
  "gem",
  "herb",
  "berry",
  "mushroom",
  "seaweed",
  "raw-fish",
  "raw-meat",
  "ingredient",
  "food",
  "tool",
  "weapon",
  "armour",
  "shield",
  "jewellery",
  "ammunition",
  "monster-drop",
  "artifact",
  "other",
] as const;

export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

/** Static game content, referenced by inventory entries using the item's ID. */
export interface ItemDefinition {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly icon?: IconDefinition;
  readonly category: ItemCategory;
  readonly tier?: number;
  /** Unit value in coins; absent or zero means not tradeable. */
  readonly value?: number;
  readonly equipment?: EquipmentDefinition;
  readonly consumable?: ConsumableDefinition;
  readonly stackable: boolean;
}

export type ItemId = ItemDefinition["id"];
