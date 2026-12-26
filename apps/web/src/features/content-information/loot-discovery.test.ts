import { gameContent } from "@glodvaka/content";
import type { LootNode } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  getCurrencyDropInformation,
  getLootDropInformation,
} from "./loot-discovery";

function drop(node: LootNode, itemId: string) {
  const result = getLootDropInformation(node, gameContent).find(
    (entry) => entry.itemId === itemId,
  );
  expect(result).toBeDefined();
  if (!result) throw new Error(`Missing drop: ${itemId}`);
  return result;
}

describe("loot discovery", () => {
  it("includes guaranteed fixed drops", () => {
    const cow = gameContent.monsters.cow;
    if (!cow) throw new Error("Missing cow");
    expect(drop(cow.loot, "bones")).toMatchObject({
      probability: 1,
      minQuantity: 1,
      maxQuantity: 1,
      guaranteed: true,
    });
  });

  it("combines conditions and weighted outcomes", () => {
    const skeleton = gameContent.monsters.skeleton;
    if (!skeleton) throw new Error("Missing skeleton");
    expect(drop(skeleton.loot, "arrow")).toMatchObject({
      probability: 0.05,
      minQuantity: 2,
      maxQuantity: 4,
      guaranteed: false,
    });
    expect(drop(skeleton.loot, "brass-sword").probability).toBeCloseTo(2 / 128);
  });

  it("resolves shared loot tables and nested conditional chances", () => {
    const mining = gameContent.activities["mine-copper"];
    if (mining?.kind !== "gathering") throw new Error("Missing mining");
    expect(drop(mining.rewards, "uncut-garnet").probability).toBeCloseTo(
      (1 / 250) * (350 / 1000),
    );
    expect(drop(mining.rewards, "copper-ore").guaranteed).toBe(true);
  });

  it("shows coin rewards separately from inventory items", () => {
    const outlaw = gameContent.monsters.outlaw;
    if (!outlaw) throw new Error("Missing outlaw");
    expect(getCurrencyDropInformation(outlaw.loot, gameContent)).toMatchObject({
      probability: 1,
      minQuantity: 8,
      maxQuantity: 15,
      guaranteed: true,
    });
  });

  it("sums duplicate drops and correctly computes their total probability", () => {
    const loot: LootNode = {
      kind: "all",
      rewards: [
        { kind: "fixed", drops: [{ itemId: "bones", quantity: 1 }] },
        {
          kind: "conditional",
          oneIn: 2,
          success: { kind: "fixed", drops: [{ itemId: "bones", quantity: 2 }] },
          failure: { kind: "nothing" },
        },
      ],
    };
    expect(drop(loot, "bones")).toMatchObject({
      probability: 1,
      minQuantity: 1,
      maxQuantity: 3,
      guaranteed: true,
    });
  });
});
