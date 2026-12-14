import type { ItemDefinition } from "@glodvaka/domain";

/** The amount paid by the player for one item. */
export function getItemBuyPrice(item: ItemDefinition): number | null {
  const { value } = item;
  return value !== undefined && Number.isSafeInteger(value) && value > 0
    ? value
    : null;
}

/** The amount received by the player for one item, rounded down. */
export function getItemSellPrice(item: ItemDefinition): number | null {
  const value = getItemBuyPrice(item);
  if (value === null) return null;

  // Compute floor(value * 7 / 10) without floating point rounding errors
  // or an intermediate multiplication outside the safe integer range.
  const price =
    Math.floor(value / 10) * 7 + Math.floor(((value % 10) * 7) / 10);
  return price > 0 ? price : null;
}
