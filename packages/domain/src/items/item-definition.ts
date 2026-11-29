import type { IconDefinition } from "../common/icon-definition";
import type { EquipmentDefinition } from "../equipment/equipment-definition";

/** Static game content, referenced by inventory entries using the item's ID. */
export interface ItemDefinition {
  readonly id: string;
  readonly name: string;
  readonly stackable: boolean;
  readonly icon?: IconDefinition;
  readonly equipment?: EquipmentDefinition;
}

export type ItemId = ItemDefinition["id"];
