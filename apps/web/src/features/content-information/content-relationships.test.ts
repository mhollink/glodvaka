import { gameContent } from "@glodvaka/content";
import { describe, expect, it } from "vitest";
import {
  getActivityLocations,
  getItemRelationships,
} from "./content-relationships";

describe("content relationships", () => {
  it("discovers acquisition, crafting and usage from the current content", () => {
    const rawBeef = getItemRelationships(gameContent, "raw-beef");
    expect(rawBeef.droppedBy.map(({ monster }) => monster.id)).toContain("cow");
    expect(rawBeef.usedBy.map(({ activity }) => activity.id)).toContain(
      "cook-beef",
    );
    const cookedBeef = getItemRelationships(gameContent, "cooked-beef");
    expect(cookedBeef.producedBy.map(({ activity }) => activity.id)).toContain(
      "cook-beef",
    );
  });

  it("resolves real gathering locations", () => {
    const mine = gameContent.activities["mine-copper"];
    if (!mine) throw new Error("Missing mining activity");
    const locations = getActivityLocations(gameContent, mine);
    expect(locations.length).toBeGreaterThan(0);
    expect(locations.every((node) => gameContent.sites[node.id])).toBe(true);
  });

  it("discovers newly registered recipes without a maintained reverse index", () => {
    const content = {
      ...gameContent,
      activities: {
        ...gameContent.activities,
        "test-use-bones": {
          id: "test-use-bones",
          name: "Use Bones",
          kind: "production" as const,
          skillId: "cooking",
          durationMs: 1000,
          experiencePerAction: 1,
          requiredFacility: ["hearth" as const],
          inputs: [{ itemId: "bones", quantity: 2 }],
          outputs: [{ itemId: "bread", quantity: 1 }],
        },
      },
    };
    expect(
      getItemRelationships(content, "bones").usedBy.map(
        (source) => source.activity.id,
      ),
    ).toContain("test-use-bones");
  });
});
