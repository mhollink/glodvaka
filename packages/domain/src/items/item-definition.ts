import type { IconDefinition } from "../common/icon-definition";
import type { EquipmentDefinition } from "../equipment/equipment-definition";
import type { ConsumableDefinition } from "./consumable-definition";

/** Static game content, referenced by inventory entries using the item's ID. */
export interface ItemDefinition {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly stackable: boolean;
  readonly icon?: IconDefinition;
  readonly equipment?: EquipmentDefinition;
  readonly consumable?: ConsumableDefinition;
}

export type ItemId = ItemDefinition["id"];
