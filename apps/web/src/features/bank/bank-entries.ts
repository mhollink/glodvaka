import type {
  BankStorage,
  ItemDefinition,
  ItemId,
  ItemQuantity,
} from "@runemark/domain";

export function getBankEntries(
  bank: BankStorage,
  items: Readonly<Record<ItemId, ItemDefinition>>,
  query = "",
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
    .sort(
      (first, second) =>
        getName(first.itemId).localeCompare(getName(second.itemId)) ||
        first.itemId.localeCompare(second.itemId),
    );
}
