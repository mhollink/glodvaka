import { describe, expect, it } from "vitest";
import { createBackpackSlots } from "./inventory-slots";

describe("Backpack slots", () => {
  it("creates an empty slot for every available position", () => {
    const slots = createBackpackSlots({
      capacity: 16,
      slots: [],
    });

    expect(slots).toHaveLength(16);

    expect(slots.every((slot) => slot.item === undefined)).toBe(true);
  });

  it("preserves individual non-stackable items", () => {
    const slots = createBackpackSlots({
      capacity: 4,
      slots: [
        { itemId: "copper-ore", quantity: 1 },
        { itemId: "copper-ore", quantity: 1 },
      ],
    });

    expect(slots.map((slot) => slot.item)).toEqual([
      { itemId: "copper-ore", quantity: 1 },
      { itemId: "copper-ore", quantity: 1 },
      undefined,
      undefined,
    ]);
  });

  it("represents a stack as a single occupied slot", () => {
    const slots = createBackpackSlots({
      capacity: 4,
      slots: [{ itemId: "arrow", quantity: 100 }],
    });

    expect(slots[0]?.item).toEqual({
      itemId: "arrow",
      quantity: 100,
    });

    expect(slots.filter((slot) => slot.item !== undefined)).toHaveLength(1);
  });

  it("generates unique slot identifiers", () => {
    const slots = createBackpackSlots({
      capacity: 32,
      slots: [],
    });

    expect(new Set(slots.map((slot) => slot.id)).size).toBe(32);
  });

  it("preserves slot identifiers when contents change", () => {
    const empty = createBackpackSlots({
      capacity: 4,
      slots: [],
    });

    const occupied = createBackpackSlots({
      capacity: 4,
      slots: [{ itemId: "copper-ore", quantity: 1 }],
    });

    expect(occupied.map((slot) => slot.id)).toEqual(
      empty.map((slot) => slot.id),
    );
  });

  it("preserves existing positions when capacity increases", () => {
    const original = createBackpackSlots({
      capacity: 16,
      slots: [],
    });

    const upgraded = createBackpackSlots({
      capacity: 24,
      slots: [],
    });

    expect(upgraded).toHaveLength(24);

    expect(upgraded.slice(0, 16)).toEqual(original);
  });
});
