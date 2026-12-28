import {
  type BankStorage,
  type Character,
  countBankItem,
  countInventoryItem,
  type EquipmentSlot,
  getUnmetSkillRequirements,
  type ItemDefinition,
  type SkillRequirement,
  type ToolType,
} from "@glodvaka/domain";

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
  const options = Object.values(items)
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
        getEquipmentTier(second.item) - getEquipmentTier(first.item) ||
        first.item.name.localeCompare(second.item.name) ||
        first.item.id.localeCompare(second.item.id),
    );

  return slot === "tool" ? selectBestToolOptions(options) : options;
}

function getEquipmentTier(item: ItemDefinition): number {
  return item.equipment?.kind === "tool"
    ? item.equipment.tier
    : (item.tier ?? -1);
}

function selectBestToolOptions(
  options: readonly EquipmentOption[],
): readonly EquipmentOption[] {
  const bestByType = new Map<ToolType, EquipmentOption>();

  // Options are already sorted from highest to lowest tier.
  for (const option of options) {
    const tool = option.item.equipment;
    if (tool?.kind !== "tool") continue;

    const best = bestByType.get(tool.toolType);

    // Prefer the best usable tool, but keep the best locked tool
    // when the player cannot equip any tool of this type yet.
    if (
      !best ||
      (best.unmetRequirements.length > 0 &&
        option.unmetRequirements.length === 0)
    ) {
      bestByType.set(tool.toolType, option);
    }
  }

  return options.filter((option) => {
    if (option.equipped) return true;

    const tool = option.item.equipment;

    return tool?.kind === "tool" && bestByType.get(tool.toolType) === option;
  });
}
