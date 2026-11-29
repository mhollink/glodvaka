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
  const change = getEquipmentChange(character, itemId, items);

  if (change.equipment === character.equipment) {
    return character;
  }

  let backpack = removeInventoryItem(character.backpack, itemId, 1);

  for (const displacedId of change.displacedItems) {
    const displaced = items[displacedId];

    if (!displaced) {
      throw new Error(`Unknown equipped item: ${displacedId}`);
    }

    backpack = addInventoryItem(backpack, displaced, 1);
  }

  return {
    ...character,
    backpack,
    equipment: change.equipment,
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

export interface EquipmentChange {
  readonly equipment: Equipment;
  readonly displacedItems: readonly ItemId[];
}

export function getEquipmentChange(
  character: Character,
  itemId: ItemId,
  items: ItemDefinitions,
): EquipmentChange {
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
    return {
      equipment: character.equipment,
      displacedItems: [],
    };
  }

  const slots = new Set<EquipmentSlot>([definition.slot]);

  if (definition.kind === "weapon" && definition.hands === 2) {
    slots.add("off-hand");
  }

  if (
    definition.slot === "off-hand" &&
    hasTwoHandedWeapon(character.equipment, items)
  ) {
    slots.add("main-hand");
  }

  const equipment = { ...character.equipment };
  const displacedItems: ItemId[] = [];

  for (const slot of slots) {
    const equipped = equipment[slot];

    if (equipped) {
      displacedItems.push(equipped);
      delete equipment[slot];
    }
  }

  equipment[definition.slot] = itemId;

  return {
    equipment,
    displacedItems,
  };
}
