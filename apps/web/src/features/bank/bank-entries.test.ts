import type { BankStorage, ItemDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getBankEntries } from "./bank-entries";

const items: Readonly<Record<string, ItemDefinition>> = {
  "copper-ore": {
    id: "copper-ore",
    name: "Copper Ore",
    stackable: false,
    category: "ore",
  },
  "birch-log": {
    id: "birch-log",
    name: "Birch Log",
    stackable: false,
    category: "log",
  },
  arrow: {
    id: "arrow",
    name: "Arrow",
    stackable: true,
    category: "ammunition",
  },
};

const bank: BankStorage = {
  items: {
    "copper-ore": 50,
    "birch-log": 10,
    arrow: 100,
  },
};

describe("Bank entries", () => {
  it("returns an empty collection for an empty bank", () => {
    expect(getBankEntries({ items: {} }, items)).toEqual([]);
  });

  it("sorts entries alphabetically by item name", () => {
    expect(getBankEntries(bank, items, "", "name")).toEqual([
      { itemId: "arrow", quantity: 100 },
      { itemId: "birch-log", quantity: 10 },
      { itemId: "copper-ore", quantity: 50 },
    ]);
  });

  it("represents non-stackable items as a single bank entry", () => {
    expect(getBankEntries(bank, items, "copper")).toEqual([
      { itemId: "copper-ore", quantity: 50 },
    ]);
  });

  it("filters entries by their item name", () => {
    expect(getBankEntries(bank, items, "birch")).toEqual([
      { itemId: "birch-log", quantity: 10 },
    ]);
  });

  it("performs case-insensitive searches", () => {
    expect(getBankEntries(bank, items, "COPPER ORE")).toEqual([
      { itemId: "copper-ore", quantity: 50 },
    ]);
  });

  it("ignores surrounding whitespace in the query", () => {
    expect(getBankEntries(bank, items, "  arrow  ")).toEqual([
      { itemId: "arrow", quantity: 100 },
    ]);
  });

  it("returns no entries when no items match", () => {
    expect(getBankEntries(bank, items, "unknown")).toEqual([]);
  });

  it("excludes zero-quantity entries", () => {
    expect(
      getBankEntries(
        {
          items: {
            "copper-ore": 0,
            arrow: 10,
          },
        },
        items,
      ),
    ).toEqual([{ itemId: "arrow", quantity: 10 }]);
  });

  it("does not modify the original bank", () => {
    const original = structuredClone(bank);

    getBankEntries(bank, items, "copper");

    expect(bank).toEqual(original);
  });
});
