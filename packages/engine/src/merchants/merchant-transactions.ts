import type { GameContent } from "@glodvaka/content";
import {
  addCoins,
  depositBankItems,
  type GameSave,
  type ItemId,
  type MerchantId,
  removeCoins,
  withdrawBankItem,
} from "@glodvaka/domain";
import { getMerchantAccessError } from "./merchant-access";
import { getItemBuyPrice, getItemSellPrice } from "./merchant-pricing";

type TradeDirection = "buy" | "sell";

function getTradeTotal(
  state: GameSave,
  content: GameContent,
  merchantId: MerchantId,
  itemId: ItemId,
  quantity: number,
  direction: TradeDirection,
): number {
  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new RangeError("Quantity must be a positive safe integer.");
  }

  const merchant = Object.hasOwn(content.merchants, merchantId)
    ? content.merchants[merchantId]
    : undefined;
  if (!merchant) throw new Error(`Unknown merchant: ${merchantId}`);

  const accessError = getMerchantAccessError(state, content, merchant);
  if (accessError) throw new Error(accessError);

  const item = Object.hasOwn(content.items, itemId)
    ? content.items[itemId]
    : undefined;
  if (!item) throw new Error(`Unknown item: ${itemId}`);

  const availableItems = direction === "buy" ? merchant.sells : merchant.buys;
  if (!availableItems.includes(itemId)) {
    throw new Error(
      `Merchant does not ${direction === "buy" ? "sell" : "buy"} this item.`,
    );
  }

  const unitPrice =
    direction === "buy" ? getItemBuyPrice(item) : getItemSellPrice(item);
  if (unitPrice === null) throw new Error("Item has no valid trade price.");

  const total = unitPrice * quantity;
  if (!Number.isSafeInteger(total)) {
    throw new RangeError("Trade total exceeds the safe integer range.");
  }
  return total;
}

export function buyItem(
  state: GameSave,
  content: GameContent,
  merchantId: MerchantId,
  itemId: ItemId,
  quantity: number,
): GameSave {
  const total = getTradeTotal(
    state,
    content,
    merchantId,
    itemId,
    quantity,
    "buy",
  );
  return {
    ...state,
    character: removeCoins(state.character, total),
    bank: depositBankItems(state.bank, [{ itemId, quantity }]),
  };
}

export function sellItem(
  state: GameSave,
  content: GameContent,
  merchantId: MerchantId,
  itemId: ItemId,
  quantity: number,
): GameSave {
  const total = getTradeTotal(
    state,
    content,
    merchantId,
    itemId,
    quantity,
    "sell",
  );
  return {
    ...state,
    bank: withdrawBankItem(state.bank, itemId, quantity),
    character: addCoins(state.character, total),
  };
}
