import {
  countInventoryItem,
  type GameSave,
  type ItemQuantity,
  removeInventoryItem,
  withdrawBankItem,
} from "@glodvaka/domain";
import {
  getAvailableQuestItemQuantity,
  getDeliveryItemQuantities,
} from "./quest-objectives";

/** Validate every quantity first, then consume from the backpack before the bank. */
export function consumeQuestItems(
  state: GameSave,
  items: readonly ItemQuantity[],
): GameSave {
  const quantities = getDeliveryItemQuantities(items);
  if (
    !quantities.every(
      ({ itemId, quantity }) =>
        getAvailableQuestItemQuantity(state, itemId) >= quantity,
    )
  ) {
    throw new Error("Required quest items are missing.");
  }
  let backpack = state.character.backpack;
  let bank = state.bank;
  for (const { itemId, quantity } of quantities) {
    const fromBackpack = Math.min(
      quantity,
      countInventoryItem(backpack, itemId),
    );
    if (fromBackpack > 0)
      backpack = removeInventoryItem(backpack, itemId, fromBackpack);
    const fromBank = quantity - fromBackpack;
    if (fromBank > 0) bank = withdrawBankItem(bank, itemId, fromBank);
  }
  return { ...state, character: { ...state.character, backpack }, bank };
}
