import {
  type BankStorage,
  countBankItem,
  depositBankItems,
  withdrawBankItem,
} from "../bank/bank";
import type { Character } from "../character/character";
import { removeInventoryItem } from "../inventory/inventory";
import type { ItemDefinition, ItemId } from "../items/item-definition";
import { getEquipmentChange } from "./equipment";
import type { EquipmentSlot } from "./equipment-definition";

export type EquipmentSource = "bank" | "backpack";

export interface EquipmentTransfer {
  readonly character: Character;
  readonly bank: BankStorage;
}

export function equipItemAtBank(
  character: Character,
  bank: BankStorage,
  itemId: ItemId,
  items: Readonly<Record<ItemId, ItemDefinition>>,
  source?: EquipmentSource,
): EquipmentTransfer {
  const change = getEquipmentChange(character, itemId, items);

  if (change.equipment === character.equipment) {
    return { character, bank };
  }

  const itemSource =
    source ?? (countBankItem(bank, itemId) > 0 ? "bank" : "backpack");

  const backpack =
    itemSource === "backpack"
      ? removeInventoryItem(character.backpack, itemId, 1)
      : character.backpack;

  const remainingBank =
    itemSource === "bank" ? withdrawBankItem(bank, itemId, 1) : bank;

  const updatedBank = depositBankItems(
    remainingBank,
    change.displacedItems.map((displacedId) => ({
      itemId: displacedId,
      quantity: 1,
    })),
  );

  return {
    character: {
      ...character,
      backpack,
      equipment: change.equipment,
    },
    bank: updatedBank,
  };
}

export function unequipItemAtBank(
  character: Character,
  bank: BankStorage,
  slot: EquipmentSlot,
): EquipmentTransfer {
  const itemId = character.equipment[slot];

  if (!itemId) {
    return { character, bank };
  }

  const equipment = { ...character.equipment };

  delete equipment[slot];

  return {
    character: {
      ...character,
      equipment,
    },
    bank: depositBankItems(bank, [{ itemId, quantity: 1 }]),
  };
}
