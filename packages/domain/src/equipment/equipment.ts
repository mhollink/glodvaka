import type { Character } from "../character/character";
import { addInventoryItem, removeInventoryItem } from "../inventory/inventory";
import type { ItemDefinition, ItemId } from "../items/item-definition";
import { getUnmetSkillRequirements } from "../skills/skill-requirement";
import type { EquipmentSlot } from "./equipment-definition";

export type Equipment = Readonly<Partial<Record<EquipmentSlot, ItemId>>>;

type ItemDefinitions = Readonly<Record<ItemId, ItemDefinition>>;

export function createEquipment(): Equipment {
  return {};
}

export function equipItem(
  character: Character,
  itemId: ItemId,
  items: ItemDefinitions,
): Character {
  const item = items[itemId];

  if (!item) {
    throw new Error(`Unknown item: ${itemId}`);
  }

  const definition = item.equipment;

  if (!definition || item.stackable) {
    throw new Error(`${item.name} cannot be equipped.`);
  }

  const unmet = getUnmetSkillRequirements(
    character.skills,
    definition.requirements,
  );

  if (unmet.length > 0) {
    throw new Error(`Skill requirements not met for ${item.name}.`);
  }

  if (character.equipment[definition.slot] === itemId) {
    return character;
  }

  // Remove the new item first, freeing a backpack slot.
  let updated: Character = {
    ...character,
    backpack: removeInventoryItem(character.backpack, itemId, 1),
  };

  updated = unequipItem(updated, definition.slot, items);

  if (definition.kind === "weapon" && definition.hands === 2) {
    updated = unequipItem(updated, "off-hand", items);
  }

  if (
    definition.slot === "off-hand" &&
    hasTwoHandedWeapon(updated.equipment, items)
  ) {
    updated = unequipItem(updated, "main-hand", items);
  }

  return {
    ...updated,
    equipment: {
      ...updated.equipment,
      [definition.slot]: itemId,
    },
  };
}

export function unequipItem(
  character: Character,
  slot: EquipmentSlot,
  items: ItemDefinitions,
): Character {
  const itemId = character.equipment[slot];

  if (!itemId) return character;

  const item = items[itemId];

  if (!item) {
    throw new Error(`Unknown equipped item: ${itemId}`);
  }

  const backpack = addInventoryItem(character.backpack, item, 1);

  const equipment = { ...character.equipment };

  delete equipment[slot];

  return {
    ...character,
    backpack,
    equipment,
  };
}

export function hasTwoHandedWeapon(
  equipment: Equipment,
  items: ItemDefinitions,
): boolean {
  const itemId = equipment["main-hand"];

  const definition = itemId ? items[itemId]?.equipment : undefined;

  return definition?.kind === "weapon" && definition.hands === 2;
}
