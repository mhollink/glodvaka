import type { GameContent } from "@glodvaka/content";
import {
  type BankStorage,
  countBankItem,
  type GameSave,
  type ItemDefinition,
  type MerchantDefinition,
} from "@glodvaka/domain";
import {
  getItemBuyPrice,
  getItemSellPrice,
  meetsRequirement,
} from "@glodvaka/engine";

/** Directions are from the player's perspective. */
export type TradeDirection = "buy" | "sell";

export interface MerchantEntry {
  readonly item: ItemDefinition;
  readonly bankQuantity: number;
  readonly unitPrice: number;
}

export function getAvailableMerchantForNpc(
  game: GameSave | null,
  content: GameContent,
  npcId: string,
): MerchantDefinition | undefined {
  if (!game) return undefined;

  const merchant = getMerchantForNpc(content, npcId);
  if (!merchant) return undefined;

  const available = (merchant.requirements ?? []).every((requirement) =>
    meetsRequirement(game, requirement, content),
  );

  return available ? merchant : undefined;
}

export function getMerchantForNpc(
  content: Pick<GameContent, "merchants">,
  npcId: string,
): MerchantDefinition | undefined {
  return Object.values(content.merchants).find(
    (merchant) => merchant.npcId === npcId,
  );
}

export function getMerchantEntries(
  merchant: MerchantDefinition,
  items: GameContent["items"],
  bank: BankStorage,
  direction: TradeDirection,
  query = "",
): readonly MerchantEntry[] {
  const itemIds = direction === "buy" ? merchant.sells : merchant.buys;
  const search = query.trim().toLowerCase();
  const entries: MerchantEntry[] = [];

  for (const itemId of itemIds) {
    const item = Object.hasOwn(items, itemId) ? items[itemId] : undefined;
    if (!item?.name.toLowerCase().includes(search)) continue;

    const unitPrice =
      direction === "buy" ? getItemBuyPrice(item) : getItemSellPrice(item);
    if (unitPrice === null) continue;

    const bankQuantity = countBankItem(bank, itemId);
    if (direction === "sell" && bankQuantity === 0) continue;

    entries.push({ item, bankQuantity, unitPrice });
  }

  return entries.sort((first, second) =>
    first.item.name.localeCompare(second.item.name),
  );
}

/** Also respect the safe integer limits enforced by bank and currency operations. */
export function getMaxTradeQuantity(
  direction: TradeDirection,
  unitPrice: number,
  coins: number,
  bankQuantity: number,
): number {
  if (
    !Number.isSafeInteger(unitPrice) ||
    unitPrice <= 0 ||
    !Number.isSafeInteger(coins) ||
    coins < 0 ||
    !Number.isSafeInteger(bankQuantity) ||
    bankQuantity < 0
  ) {
    return 0;
  }

  return direction === "buy"
    ? Math.min(
        Math.floor(coins / unitPrice),
        Number.MAX_SAFE_INTEGER - bankQuantity,
      )
    : Math.min(
        bankQuantity,
        Math.floor((Number.MAX_SAFE_INTEGER - coins) / unitPrice),
      );
}

export function parseTradeQuantity(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;

  const quantity = Number(value);
  return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : null;
}
