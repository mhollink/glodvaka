import { getCombatLevel } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { gameContent } from "./index";

const targets = [
  ["forest-spider", 8],
  ["giant-spider", 18],
  ["mountain-wolf", 32],
  ["mountain-bear", 45],
  ["rogue-miner", 38],
  ["mountain-bandit", 52],
  ["cave-troll", 70],
  ["stone-golem", 95],
  ["giant-crab", 22],
  ["coastal-raider", 35],
  ["raider-archer", 42],
  ["raider-captain", 55],
  ["drowned-warrior", 70],
  ["drowned-seer", 85],
  ["frost-wolf", 55],
  ["snow-bear", 70],
  ["ice-troll", 85],
  ["frost-wraith", 100],
  ["frost-jotunn", 120],
  ["ancient-frost-jotunn", 140],
  ["corrupted-wolf", 65],
  ["forest-wraith", 80],
  ["huldra", 95],
  ["thorn-guardian", 110],
  ["ancient-treant", 130],
  ["rune-guardian", 150],
  ["ash-hound", 90],
  ["cinder-elemental", 105],
  ["ashen-warrior", 115],
  ["ashen-marksman", 130],
  ["ashen-warlord", 150],
  ["fire-jotunn", 175],
  ["infernal-guardian", 200],
  ["grjotarr", 350],
  ["hrimnir", 444],
  ["varkadr", 520],
] as const;

describe("regional combat expansion", () => {
  it.each(targets)("%s has the intended combat level", (id, level) => {
    const monster = gameContent.monsters[id];
    expect(monster).toBeDefined();
    if (!monster) throw new Error(`Unknown monster: ${id}`);
    expect(
      Math.abs(getCombatLevel(monster.combat) - level),
    ).toBeLessThanOrEqual(1);
    const activityId = `fight-${id}`;
    expect(gameContent.activities[activityId]).toMatchObject({
      kind: "combat",
      monsterId: id,
    });
    expect(
      Object.values(gameContent.sites).some((site) =>
        site.activityIds.includes(activityId),
      ),
    ).toBe(true);
  });
});
