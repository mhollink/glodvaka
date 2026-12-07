import { describe, expect, it } from "vitest";
import { gameContent } from "../game-content";
import { npcs } from "./index";

describe("NPC content", () => {
  it("all NPCs have unique identifiers", () => {
    const ids = npcs.map((npc) => npc.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all NPCs are placed at valid world nodes", () => {
    const nodeIds = new Set([
      ...Object.keys(gameContent.locations),
      ...Object.keys(gameContent.sites),
    ]);

    for (const npc of npcs) {
      expect(
        nodeIds.has(npc.nodeId),
        `${npc.id}: unknown world node '${npc.nodeId}'`,
      ).toBe(true);
    }
  });

  it("all NPCs have non-empty identifiers", () => {
    for (const npc of npcs) {
      expect(npc.id.trim(), npc.name).not.toBe("");
    }
  });

  it("all NPCs have non-empty titles and descriptions", () => {
    for (const npc of npcs) {
      expect(npc.title.trim(), npc.id).not.toBe("");
      expect(npc.description.trim(), npc.id).not.toBe("");
    }
  });
});
