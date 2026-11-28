import { describe, expect, it } from "vitest";
import { experienceForLevel } from "../experience/experience-table";
import { getUnmetSkillRequirements } from "./skill-requirement";

describe("Skill requirements", () => {
  it("accepts activities without requirements", () => {
    expect(getUnmetSkillRequirements({})).toEqual([]);
  });

  it("accepts an exact required level", () => {
    expect(
      getUnmetSkillRequirements({ mining: experienceForLevel(10) }, [
        { skillId: "mining", level: 10 },
      ]),
    ).toEqual([]);
  });

  it("rejects insufficient levels", () => {
    const requirement = {
      skillId: "mining",
      level: 10,
    };

    expect(
      getUnmetSkillRequirements({ mining: experienceForLevel(9) }, [
        requirement,
      ]),
    ).toEqual([requirement]);
  });

  it("returns only unmet requirements", () => {
    const requirement = {
      skillId: "smithing",
      level: 5,
    };

    expect(
      getUnmetSkillRequirements({ mining: experienceForLevel(10) }, [
        { skillId: "mining", level: 5 },
        requirement,
      ]),
    ).toEqual([requirement]);
  });
});
