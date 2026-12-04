import { describe, expect, it } from "vitest";
import {
  getCelebrationIntensity,
  getLevelUpCelebration,
} from "./celebration-intensity";
import { canReplaceCelebration } from "./celebration-presets";

describe("Celebration intensity", () => {
  it.each([
    [1, 2, "normal"],
    [24, 25, "notable"],
    [25, 26, "normal"],
    [49, 50, "major"],
    [50, 51, "normal"],
    [74, 75, "epic"],
    [75, 76, "normal"],
    [98, 99, "legendary"],
    [23, 28, "notable"],
    [48, 80, "epic"],
    [1, 99, "legendary"],
  ])(
    "level %i to %i produces a %s celebration",
    (previousLevel, currentLevel, expected) => {
      expect(
        getCelebrationIntensity({
          mining: {
            previousLevel,
            currentLevel,
          },
        }),
      ).toBe(expected);
    },
  );

  it("uses the highest milestone across multiple skills", () => {
    expect(
      getCelebrationIntensity({
        mining: {
          previousLevel: 24,
          currentLevel: 25,
        },
        woodcutting: {
          previousLevel: 98,
          currentLevel: 99,
        },
      }),
    ).toBe("legendary");
  });
});

describe("Milestone announcements", () => {
  it("reports the milestone crossed rather than the resulting level", () => {
    expect(
      getLevelUpCelebration({
        mining: { previousLevel: 48, currentLevel: 54 },
      }),
    ).toEqual({ intensity: "major", milestone: 50, skillIds: ["mining"] });
  });
  it("includes every skill crossing the highest milestone", () => {
    expect(
      getLevelUpCelebration({
        mining: { previousLevel: 98, currentLevel: 99 },
        woodcutting: { previousLevel: 90, currentLevel: 99 },
        fishing: { previousLevel: 49, currentLevel: 50 },
      }),
    ).toEqual({
      intensity: "legendary",
      milestone: 99,
      skillIds: ["mining", "woodcutting"],
    });
  });
  it("does not announce an already reached milestone", () => {
    expect(
      getLevelUpCelebration({
        mining: { previousLevel: 75, currentLevel: 76 },
      }),
    ).toEqual({ intensity: "normal", skillIds: [] });
  });
  it("protects mastery from interruption by a lesser celebration", () => {
    expect(canReplaceCelebration("legendary", "normal")).toBe(false);
    expect(canReplaceCelebration("epic", "legendary")).toBe(true);
    expect(canReplaceCelebration("normal", "normal")).toBe(true);
  });
});
