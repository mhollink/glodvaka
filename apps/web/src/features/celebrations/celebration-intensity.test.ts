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
    ).toEqual({
      intensity: "major",
      milestones: [{ skillId: "mining", level: 50 }],
    });
  });
  it("includes every skill crossing a milestone, highest first", () => {
    expect(
      getLevelUpCelebration({
        fishing: { previousLevel: 49, currentLevel: 50 },
        mining: { previousLevel: 98, currentLevel: 99 },
        woodcutting: { previousLevel: 90, currentLevel: 99 },
        strength: { previousLevel: 24, currentLevel: 25 },
        attack: { previousLevel: 75, currentLevel: 76 },
      }),
    ).toEqual({
      intensity: "legendary",
      milestones: [
        { skillId: "mining", level: 99 },
        { skillId: "woodcutting", level: 99 },
        { skillId: "fishing", level: 50 },
        { skillId: "strength", level: 25 },
      ],
    });
  });
  it("includes only the highest new milestone per skill", () => {
    expect(
      getLevelUpCelebration({
        mining: { previousLevel: 1, currentLevel: 80 },
        fishing: { previousLevel: 24, currentLevel: 52 },
      }),
    ).toEqual({
      intensity: "epic",
      milestones: [
        { skillId: "mining", level: 75 },
        { skillId: "fishing", level: 50 },
      ],
    });
  });
  it("groups skills crossing the same milestone", () => {
    expect(
      getLevelUpCelebration({
        attack: { previousLevel: 49, currentLevel: 50 },
        constitution: { previousLevel: 49, currentLevel: 51 },
      }),
    ).toEqual({
      intensity: "major",
      milestones: [
        { skillId: "attack", level: 50 },
        { skillId: "constitution", level: 50 },
      ],
    });
  });
  it("does not announce an already reached milestone", () => {
    expect(
      getLevelUpCelebration({
        mining: { previousLevel: 75, currentLevel: 76 },
      }),
    ).toEqual({ intensity: "normal", milestones: [] });
  });
  it("protects mastery from interruption by a lesser celebration", () => {
    expect(canReplaceCelebration("legendary", "normal")).toBe(false);
    expect(canReplaceCelebration("epic", "legendary")).toBe(true);
    expect(canReplaceCelebration("normal", "normal")).toBe(true);
  });
});
