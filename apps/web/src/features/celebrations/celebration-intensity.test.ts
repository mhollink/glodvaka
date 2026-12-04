import { describe, expect, it } from "vitest";
import { getCelebrationIntensity } from "./celebration-intensity";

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
