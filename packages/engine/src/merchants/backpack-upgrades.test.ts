import type { GameContent } from "@glodvaka/content";
import {
  addInventoryItem,
  experienceForLevel,
  type GameSave,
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
import {
  buyBackpackUpgrade,
  getBackpackUpgradeOffer,
} from "./backpack-upgrades";

const npc: NpcDefinition = {
  id: "vendor",
  name: "Vendor",
  title: "Vendor",
  description: "Sells packs.",
  nodeId: "test-town",
  dialogue: {
    entryNodeId: "hello",
    nodes: { hello: { text: "Hello", choices: [] } },
  },
};
const merchant: MerchantDefinition = {
  id: "vendor",
  npcId: npc.id,
  buys: [],
  sells: [],
  backpackUpgrades: {
    requirements: [{ kind: "flag", flagId: "unlocked" }],
    tiers: [
      { capacity: 20, price: 0 },
      {
        capacity: 24,
        price: 50_000,
        requirements: [{ kind: "skill-level", skillId: "strength", level: 20 }],
      },
    ],
  },
};
const content: GameContent = {
  ...testContent,
  merchants: { [merchant.id]: merchant },
  npcs: { [npc.id]: npc },
};
function game(unlocked = true): GameSave {
  const initial = createTestGame(content);
  const item = content.items["birch-log"];
  if (!item) throw new Error("Missing test item");
  return {
    ...initial,
    character: {
      ...initial.character,
      backpack: addInventoryItem({ capacity: 16, slots: [] }, item, 1),
    },
    progressionFlags: unlocked ? { unlocked: true } : {},
  };
}
function buy(state: GameSave, capacity: number) {
  return buyBackpackUpgrade(state, content, merchant.id, capacity);
}

describe("Backpack upgrade services", () => {
  it("requires the unlock flag and NPC presence", () => {
    expect(() => buy(game(false), 20)).toThrow(/not unlocked/);
    const initial = game();
    expect(() =>
      buy(
        {
          ...initial,
          character: { ...initial.character, nodeId: "test-village" },
        },
        20,
      ),
    ).toThrow(/present/);
  });
  it("claims the first upgrade once, for free, preserving contents and other state", () => {
    const initial = game();
    const result = executeTestCommand(
      initial,
      { type: "BUY_BACKPACK_UPGRADE", merchantId: merchant.id, capacity: 20 },
      START,
      content,
    ).state;
    expect(result.character.backpack.capacity).toBe(20);
    expect(initial.character.backpack.capacity).toBe(16);
    expect(result.character.backpack.slots).toEqual(
      initial.character.backpack.slots,
    );
    expect(result.character.coins).toBe(0);
    expect(result.bank).toBe(initial.bank);
    expect(() => buy(result, 20)).toThrow(/next available/);
    expect(() => buy(initial, 24)).toThrow(/next available/);
  });
  it("requires strength and coins for paid upgrades, then reaches maximum capacity", () => {
    const first = buy(game(), 20);
    expect(() => buy(first, 24)).toThrow(/requirements/);
    const trained: GameSave = {
      ...first,
      character: {
        ...first.character,
        skills: { ...first.character.skills, strength: experienceForLevel(20) },
      },
    };
    expect(() => buy(trained, 24)).toThrow(/Insufficient coins/);
    const wealthy = {
      ...trained,
      character: { ...trained.character, coins: 50_001 },
    };
    const result = buy(wealthy, 24);
    expect(result.character.coins).toBe(1);
    expect(result.character.backpack.capacity).toBe(24);
    expect(getBackpackUpgradeOffer(result, content, merchant)).toBeNull();
  });
});
