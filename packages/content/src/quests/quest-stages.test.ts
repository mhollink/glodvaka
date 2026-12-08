import { describe, expect, it } from "vitest";
import { gameContent } from "../game-content";

describe("Quest stages", () => {
  it("groups every objective exactly once with valid stage identifiers", () => {
    for (const quest of Object.values(gameContent.quests)) {
      if (!quest.stages) continue;
      expect(quest.stages.length, quest.id).toBeGreaterThan(0);
      const ids = quest.stages.map((stage) => stage.id);
      expect(new Set(ids).size, quest.id).toBe(ids.length);
      for (const stage of quest.stages) {
        expect(stage.id.trim(), quest.id).not.toBe("");
        expect(stage.title.trim(), stage.id).not.toBe("");
        expect(stage.objectiveIds.length, stage.id).toBeGreaterThan(0);
      }
      expect(
        quest.stages.flatMap((stage) => stage.objectiveIds).sort(),
        quest.id,
      ).toEqual(quest.objectives.map((objective) => objective.id).sort());
    }
  });
});
