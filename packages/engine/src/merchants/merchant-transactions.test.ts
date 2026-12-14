import type { GameContent } from "@glodvaka/content";
import {
  countBankItem,
  type GameSave,
  type ItemDefinition,
  type MerchantDefinition,
  type NpcDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  createTestGame,
  executeTestCommand,
  START,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { getMerchantAccessError } from "./merchant-access";
import { getItemBuyPrice, getItemSellPrice } from "./merchant-pricing";
import { buyItem, sellItem } from "./merchant-transactions";

const npc: NpcDefinition = {
  id: "trader",
  name: "Trader",
  title: "Merchant",
  description: "A test merchant.",
  nodeId: "test-village",
  dialogue: {
    entryNodeId: "greeting",
    nodes: { greeting: { text: "Welcome.", choices: [] } },
  },
};

function item(id: string, value?: number): ItemDefinition {
  return {
    id,
    name: id,
    category: "other",
    stackable: false,
    ...(value === undefined ? {} : { value }),
  };
}

const merchant: MerchantDefinition = {
  id: "trader-merchant",
  npcId: npc.id,
  buys: ["birch-log", "copper-ore", "feather", "bones"],
  sells: ["birch-log", "raw-herring", "feather", "bones"],
};

const content: GameContent = {
  ...testContent,
  items: {
    ...testContent.items,
    "birch-log": item("birch-log", 5),
    "copper-ore": item("copper-ore", 12),
    "raw-herring": item("raw-herring", 10),
    feather: item("feather", 1),
    bones: item("bones"),
  },
  npcs: { [npc.id]: npc },
  merchants: { [merchant.id]: merchant },
};

function game(): GameSave {
  const initial = createTestGame(content);
  return {
    ...initial,
    character: {
      ...initial.character,
      coins: 100,
      nodeId: npc.nodeId,
      locationId: npc.nodeId,
    },
    bank: { items: { "birch-log": 10, "copper-ore": 3, feather: 2, bones: 2 } },
  };
}

function buy(state: GameSave, itemId = "birch-log", quantity = 2): GameSave {
  return buyItem(state, content, merchant.id, itemId, quantity);
}

function sell(state: GameSave, itemId = "birch-log", quantity = 2): GameSave {
  return sellItem(state, content, merchant.id, itemId, quantity);
}

describe("merchant pricing", () => {
  it("uses the item value and rounds the 70% sale price down per unit", () => {
    expect(getItemBuyPrice(item("test", 5))).toBe(5);
    expect(getItemSellPrice(item("test", 5))).toBe(3);
    expect(getItemSellPrice(item("test", 90))).toBe(63);
    expect(getItemSellPrice(item("test", Number.MAX_SAFE_INTEGER))).toBe(
      Number((BigInt(Number.MAX_SAFE_INTEGER) * 7n) / 10n),
    );
  });

  it.each([undefined, 0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects an invalid or absent value: %s",
    (value) => {
      expect(getItemBuyPrice(item("test", value))).toBeNull();
      expect(getItemSellPrice(item("test", value))).toBeNull();
    },
  );

  it("does not offer a zero-coin sale", () => {
    expect(getItemBuyPrice(item("test", 1))).toBe(1);
    expect(getItemSellPrice(item("test", 1))).toBeNull();
  });
});

describe("merchant transactions", () => {
  it("buys directly into the bank without a bank facility or backpack change", () => {
    const initial = game();
    const result = buy(initial);
    expect(result.character.coins).toBe(90);
    expect(countBankItem(result.bank, "birch-log")).toBe(12);
    expect(result.character.backpack).toBe(initial.character.backpack);
    expect(initial.character.coins).toBe(100);
    expect(countBankItem(initial.bank, "birch-log")).toBe(10);
    expect(result.quests).toBe(initial.quests);
  });

  it("sells directly from the bank, deleting empty entries", () => {
    const initial = game();
    const result = sell(initial, "copper-ore", 3);
    expect(result.character.coins).toBe(124);
    expect(Object.hasOwn(result.bank.items, "copper-ore")).toBe(false);
    expect(result.character.backpack).toBe(initial.character.backpack);
    expect(countBankItem(initial.bank, "copper-ore")).toBe(3);
  });

  it("makes buying and immediately reselling unprofitable", () => {
    const initial = game();
    const result = sell(buy(initial));
    expect(result.character.coins).toBe(96);
    expect(result.bank).toEqual(initial.bank);
  });

  it("uses the merchant's separate buy and sell lists", () => {
    expect(() => buy(game(), "copper-ore")).toThrow(/does not sell/);
    expect(() => sell(game(), "raw-herring")).toThrow(/does not buy/);
    expect(countBankItem(buy(game(), "raw-herring").bank, "raw-herring")).toBe(
      2,
    );
  });

  it("rejects insufficient coins or bank stock without mutating state", () => {
    const initial = game();
    const snapshot = structuredClone(initial);
    expect(() => buy(initial, "birch-log", 21)).toThrow(/Insufficient coins/);
    expect(() => sell(initial, "birch-log", 11)).toThrow(/Not enough items/);
    expect(initial).toEqual(snapshot);
  });

  it.each([0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid quantities: %s",
    (quantity) => {
      expect(() => buy(game(), "birch-log", quantity)).toThrow(/Quantity/);
      expect(() => sell(game(), "birch-log", quantity)).toThrow(/Quantity/);
    },
  );

  it("rejects missing and zero sale prices", () => {
    expect(() => buy(game(), "bones")).toThrow(/valid trade price/);
    expect(() => sell(game(), "bones")).toThrow(/valid trade price/);
    expect(() => sell(game(), "feather")).toThrow(/valid trade price/);
  });

  it("rejects unknown content IDs, including inherited properties", () => {
    expect(() => buyItem(game(), content, "toString", "birch-log", 1)).toThrow(
      /Unknown merchant/,
    );
    expect(() => buy(game(), "toString")).toThrow(/Unknown item/);
    const broken = { ...merchant, npcId: "missing" };
    expect(getMerchantAccessError(game(), content, broken)).toMatch(
      /Unknown NPC/,
    );
  });

  it("rejects trading remotely and during standalone or activity travel", () => {
    const remote = createTestGame(content);
    const initial = game();
    const travel = { legs: [], index: 0 };
    expect(() => buy(remote)).toThrow(/present/);
    expect(() => sell(remote)).toThrow(/present/);
    expect(() =>
      buy({
        ...initial,
        standaloneTravel: { destinationId: "test-town", elapsedMs: 0, travel },
      }),
    ).toThrow(/present/);
    expect(() =>
      sell({
        ...initial,
        activeActivity: {
          nodeId: "test-forest",
          activityId: "chop-birch",
          status: "running",
          phase: "travel-to-activity",
          elapsedMs: 0,
          travel,
        },
      }),
    ).toThrow(/present/);
  });

  it("enforces existing progression requirements", () => {
    const locked: MerchantDefinition = {
      ...merchant,
      requirements: [{ kind: "flag", flagId: "trade-unlocked" }],
    };
    const lockedContent = { ...content, merchants: { [merchant.id]: locked } };
    const initial = game();
    expect(() =>
      buyItem(initial, lockedContent, merchant.id, "birch-log", 1),
    ).toThrow(/requirements/);
    const unlocked = {
      ...initial,
      progressionFlags: { "trade-unlocked": true },
    } satisfies GameSave;
    expect(
      buyItem(unlocked, lockedContent, merchant.id, "birch-log", 1).character
        .coins,
    ).toBe(95);
  });

  it("guards the total, bank quantity and coin balance against overflow", () => {
    const initial = game();
    expect(() => buy(initial, "birch-log", Number.MAX_SAFE_INTEGER)).toThrow(
      /safe integer/,
    );
    expect(() =>
      buy({
        ...initial,
        bank: { items: { "birch-log": Number.MAX_SAFE_INTEGER } },
      }),
    ).toThrow(/overflow/);
    expect(() =>
      sell({
        ...initial,
        character: { ...initial.character, coins: Number.MAX_SAFE_INTEGER },
      }),
    ).toThrow(/Coins/);
  });

  it("executes both commands through the simulation pipeline", () => {
    const initial = game();
    const bought = executeTestCommand(
      initial,
      {
        type: "BUY_ITEM",
        merchantId: merchant.id,
        itemId: "birch-log",
        quantity: 2,
      },
      START + 1_000,
      content,
    );
    expect(bought.state.lastSimulatedAt).toBe(START + 1_000);
    expect(bought.state.character.coins).toBe(90);
    expect(bought.summary.coinsGained).toBe(0);
    const sold = executeTestCommand(
      bought.state,
      {
        type: "SELL_ITEM",
        merchantId: merchant.id,
        itemId: "birch-log",
        quantity: 2,
      },
      START + 2_000,
      content,
    );
    expect(sold.state.character.coins).toBe(96);
    expect(sold.state.bank).toEqual(initial.bank);
    expect(sold.summary.coinsGained).toBe(0);
  });
});
