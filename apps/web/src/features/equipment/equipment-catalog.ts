import {
  type BankStorage,
  type Character,
  countBankItem,
  countInventoryItem,
  type EquipmentSlot,
  getUnmetSkillRequirements,
  type ItemDefinition,
  type SkillRequirement,
} from "@runemark/domain";

export interface EquipmentOption {
  readonly item: ItemDefinition;
  readonly bankQuantity: number;
  readonly backpackQuantity: number;
  readonly equipped: boolean;
  readonly unmetRequirements: readonly SkillRequirement[];
}

export function getEquipmentOptions(
  character: Character,
  bank: BankStorage,
  items: Readonly<Record<string, ItemDefinition>>,
  slot: EquipmentSlot,
): readonly EquipmentOption[] {
  return Object.values(items)
    .filter((item) => !item.stackable && item.equipment?.slot === slot)
    .map((item) => ({
      item,
      bankQuantity: countBankItem(bank, item.id),
      backpackQuantity: countInventoryItem(character.backpack, item.id),
      equipped: character.equipment[slot] === item.id,
      unmetRequirements: getUnmetSkillRequirements(
        character.skills,
        item.equipment?.requirements,
      ),
    }))
    .filter(
      (option) =>
        option.equipped ||
        option.bankQuantity > 0 ||
        option.backpackQuantity > 0,
    )
    .sort(
      (first, second) =>
        Number(second.equipped) - Number(first.equipped) ||
        first.unmetRequirements.length - second.unmetRequirements.length ||
        first.item.name.localeCompare(second.item.name),
    );
}
