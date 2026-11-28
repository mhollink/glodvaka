import type { Inventory, InventorySlot } from "@runemark/domain";

export interface BackpackSlot {
  readonly id: string;
  readonly item: InventorySlot | undefined;
}

export function createBackpackSlots(
  inventory: Inventory,
): readonly BackpackSlot[] {
  return Array.from({ length: inventory.capacity }, (_, position) => ({
    id: `backpack-slot-${position + 1}`,
    item: inventory.slots[position],
  }));
}
