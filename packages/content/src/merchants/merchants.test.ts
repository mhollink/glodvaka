import { describe, expect, it } from "vitest";
import { gameContent } from "../index";
import { merchants } from "./index";

describe("merchant content", () => {
  it("uses valid coin values; undefined and zero are non-tradeable", () => {
    for (const item of Object.values(gameContent.items)) {
      if (item.value === undefined) continue;
      expect(Number.isSafeInteger(item.value), item.id).toBe(true);
      expect(item.value, item.id).toBeGreaterThanOrEqual(0);
    }
  });

  it("registers each merchant once and links to a settlement NPC", () => {
    expect(merchants.length).toBeGreaterThan(0);
    expect(Object.keys(gameContent.merchants)).toHaveLength(merchants.length);
    const npcIds = new Set<string>();
    for (const merchant of merchants) {
      expect(gameContent.merchants[merchant.id]).toBe(merchant);
      const npc = gameContent.npcs[merchant.npcId];
      expect(npc, merchant.id).toBeDefined();
      expect(
        gameContent.locations[npc?.nodeId ?? ""],
        merchant.id,
      ).toBeDefined();
      expect(npcIds.has(merchant.npcId), merchant.id).toBe(false);
      npcIds.add(merchant.npcId);
    }
  });

  it("defines ordered backpack upgrades and valid prices", () => {
    for (const merchant of Object.values(gameContent.merchants)) {
      const service = merchant.backpackUpgrades;
      if (!service) continue;
      expect(service.tiers.length, merchant.id).toBeGreaterThan(0);
      let previous = 0;
      for (const tier of service.tiers) {
        expect(
          Number.isSafeInteger(tier.capacity) && tier.capacity > previous,
          merchant.id,
        ).toBe(true);
        expect(
          Number.isSafeInteger(tier.price) && tier.price >= 0,
          merchant.id,
        ).toBe(true);
        previous = tier.capacity;
      }
    }
  });

  it("has valid, unique item references and positive trade prices", () => {
    for (const merchant of merchants) {
      for (const items of [merchant.buys, merchant.sells]) {
        expect(items.length, merchant.id).toBeGreaterThan(0);
        expect(new Set(items).size, merchant.id).toBe(items.length);
        for (const id of items) {
          const item = gameContent.items[id];
          expect(item, `${merchant.id}: ${id}`).toBeDefined();
          expect(item?.value, `${merchant.id}: ${id}`).toBeGreaterThanOrEqual(
            2,
          );
        }
      }
    }
  });
});
