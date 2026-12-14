import type { ItemDefinition, MerchantDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  getMaxTradeQuantity,
  getMerchantEntries,
  getMerchantForNpc,
  parseTradeQuantity,
} from "./merchant-catalog";

const merchant: MerchantDefinition = {
  id: "test-merchant",
  npcId: "test-npc",
  buys: ["log", "plank", "unpriced", "missing", "cheap"],
  sells: ["log", "bread", "unpriced", "missing", "cheap"],
};

function item(id: string, name: string, value?: number): ItemDefinition {
  return {
    id,
    name,
    category: "other",
    stackable: false,
    ...(value === undefined ? {} : { value }),
  };
}

const items = {
  log: item("log", "Birch Log", 5),
  plank: item("plank", "Birch Plank", 8),
  bread: item("bread", "Bread", 12),
  unpriced: item("unpriced", "Unpriced"),
  cheap: item("cheap", "Cheap Item", 1),
};
const bank = { items: { log: 10, plank: 3, bread: 50, cheap: 2 } };

function entries(direction: "buy" | "sell", query = "") {
  return getMerchantEntries(merchant, items, bank, direction, query).map(
    ({ item, bankQuantity, unitPrice }) => ({
      id: item.id,
      bankQuantity,
      unitPrice,
    }),
  );
}

describe("merchant catalog", () => {
  it("finds the merchant associated with an NPC", () => {
    const content = { merchants: { [merchant.id]: merchant } };
    expect(getMerchantForNpc(content, merchant.npcId)).toBe(merchant);
    expect(getMerchantForNpc(content, "other-npc")).toBeUndefined();
  });

  it("lists only valid merchant stock with the full item value", () => {
    expect(entries("buy")).toEqual([
      { id: "log", bankQuantity: 10, unitPrice: 5 },
      { id: "bread", bankQuantity: 50, unitPrice: 12 },
      { id: "cheap", bankQuantity: 2, unitPrice: 1 },
    ]);
  });

  it("lists only accepted banked items with rounded selling prices", () => {
    expect(entries("sell")).toEqual([
      { id: "log", bankQuantity: 10, unitPrice: 3 },
      { id: "plank", bankQuantity: 3, unitPrice: 5 },
    ]);
  });

  it("filters names case-insensitively and ignores surrounding whitespace", () => {
    expect(entries("sell", "  BIRCH PLANK  ")).toEqual([
      { id: "plank", bankQuantity: 3, unitPrice: 5 },
    ]);
    expect(entries("buy", "plank")).toEqual([]);
  });

  it("keeps unowned buyable items visible but hides unowned sellable items", () => {
    const emptyBank = { items: {} };
    expect(getMerchantEntries(merchant, items, emptyBank, "buy")).toHaveLength(
      3,
    );
    expect(getMerchantEntries(merchant, items, emptyBank, "sell")).toEqual([]);
  });

  it("reflects bank changes without mutating content or inventory", () => {
    const original = structuredClone(bank);
    const next = { items: { ...bank.items, log: 0 } };
    expect(getMerchantEntries(merchant, items, next, "sell")).toHaveLength(1);
    expect(bank).toEqual(original);
    expect(merchant.buys).toContain("log");
  });
});

describe("maximum trade quantity", () => {
  it("limits purchases to the available coins", () => {
    expect(getMaxTradeQuantity("buy", 5, 24, 10)).toBe(4);
    expect(getMaxTradeQuantity("buy", 5, 4, 10)).toBe(0);
  });

  it("limits sales to banked items", () => {
    expect(getMaxTradeQuantity("sell", 3, 0, 10)).toBe(10);
    expect(getMaxTradeQuantity("sell", 3, 100, 0)).toBe(0);
  });

  it("respects bank and coin safe integer limits", () => {
    const max = Number.MAX_SAFE_INTEGER;
    expect(getMaxTradeQuantity("buy", 5, 100, max - 3)).toBe(3);
    expect(getMaxTradeQuantity("sell", 3, max - 8, 10)).toBe(2);
    expect(getMaxTradeQuantity("sell", 3, max, 10)).toBe(0);
  });

  it("rejects invalid values", () => {
    expect(getMaxTradeQuantity("buy", 0, 10, 0)).toBe(0);
    expect(getMaxTradeQuantity("buy", 5, -1, 0)).toBe(0);
    expect(getMaxTradeQuantity("sell", 5, 10, Number.NaN)).toBe(0);
  });
});

describe("trade quantity input", () => {
  it("accepts positive safe integers", () => {
    expect(parseTradeQuantity("100")).toBe(100);
    expect(parseTradeQuantity(String(Number.MAX_SAFE_INTEGER))).toBe(
      Number.MAX_SAFE_INTEGER,
    );
  });

  it.each(["", "0", "-1", "1.5", "1e3", "Infinity", "9007199254740992"])(
    "rejects %s",
    (value) => expect(parseTradeQuantity(value)).toBeNull(),
  );
});
