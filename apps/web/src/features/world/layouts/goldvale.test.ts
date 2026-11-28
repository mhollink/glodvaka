import { gameContent } from "@runemark/content";
import { describe, expect, it } from "vitest";
import { getRegionalNodes } from "../world-model";
import { goldvaleCoordinates } from "./goldvale";

describe("Goldvale layout", () => {
  const nodes = getRegionalNodes(gameContent, "goldvale");

  it("defines coordinates for every Goldvale node", () => {
    expect(Object.keys(goldvaleCoordinates).sort()).toEqual(
      nodes.map((node) => node.id).sort(),
    );
  });

  it.each(Object.entries(goldvaleCoordinates))(
    "defines valid coordinates for %s",
    (_, [x, y]) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(100);

      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(100);
    },
  );

  it("does not place multiple nodes at identical coordinates", () => {
    const positions = Object.values(goldvaleCoordinates).map(
      ([x, y]) => `${x}:${y}`,
    );

    expect(new Set(positions).size).toBe(positions.length);
  });
});
