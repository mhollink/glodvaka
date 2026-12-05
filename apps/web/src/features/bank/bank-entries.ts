import {
  type BankStorage,
  ITEM_CATEGORIES,
  type ItemDefinition,
  type ItemId,
  type ItemQuantity,
} from "@glodvaka/domain";

export function getBankEntries(
  bank: BankStorage,
  items: Readonly<Record<ItemId, ItemDefinition>>,
  query = "",
  sortMode: BankSortMode = DEFAULT_BANK_SORT_MODE,
): readonly ItemQuantity[] {
  const normalizedQuery = query.trim().toLowerCase();

  const getName = (itemId: ItemId) => items[itemId]?.name ?? itemId;

  return Object.entries(bank.items)
    .filter(([, quantity]) => quantity > 0)
    .map(([itemId, quantity]) => ({
      itemId,
      quantity,
    }))
    .filter(({ itemId }) =>
      getName(itemId).toLowerCase().includes(normalizedQuery),
    )
    .sort((first, second) => {
      const firstItem = items[first.itemId];
      const secondItem = items[second.itemId];

      const byName =
        getName(first.itemId).localeCompare(getName(second.itemId)) ||
        first.itemId.localeCompare(second.itemId);

      switch (sortMode) {
        case "type":
          return (
            compareByCategory(firstItem, secondItem) ||
            compareByTier(firstItem, secondItem) ||
            byName
          );

        case "tier":
          return (
            compareByTier(firstItem, secondItem) ||
            compareByCategory(firstItem, secondItem) ||
            byName
          );

        default:
          return byName;
      }
    });
}

export const BANK_SORT_MODES = ["type", "tier", "name"] as const;
export type BankSortMode = (typeof BANK_SORT_MODES)[number];
export const DEFAULT_BANK_SORT_MODE: BankSortMode = "type";

function compareByCategory(
  first?: ItemDefinition,
  second?: ItemDefinition,
): number {
  return (
    ITEM_CATEGORIES.indexOf(first?.category ?? "other") -
    ITEM_CATEGORIES.indexOf(second?.category ?? "other")
  );
}

function getTier(item?: ItemDefinition): number {
  return (
    item?.tier ??
    (item?.equipment?.kind === "tool"
      ? item.equipment.tier
      : Number.MAX_SAFE_INTEGER)
  );
}

function compareByTier(
  first?: ItemDefinition,
  second?: ItemDefinition,
): number {
  return getTier(first) - getTier(second);
}
