import {
  experienceForLevel,
  type GatheringActivityDefinition,
  levelForExperience,
  MAX_SKILL_LEVEL,
  MIN_SKILL_LEVEL,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { gameContent } from "./index";

const MS_PER_HOUR = 3_600_000;

function experiencePerHour(activity: GatheringActivityDefinition): number {
  return (activity.experiencePerAction * MS_PER_HOUR) / activity.durationMs;
}

function requiredLevel(activity: GatheringActivityDefinition): number {
  return (
    activity.requirements?.find(
      (requirement) => requirement.skillId === activity.skillId,
    )?.level ?? MIN_SKILL_LEVEL
  );
}

function estimateTrainingHours(
  activities: readonly GatheringActivityDefinition[],
  startLevel = MIN_SKILL_LEVEL,
  targetLevel = MAX_SKILL_LEVEL,
): number {
  let experience = experienceForLevel(startLevel);
  let durationMs = 0;

  const targetExperience = experienceForLevel(targetLevel);

  const rankedActivities = [...activities].sort(
    (a, b) =>
      experiencePerHour(b) - experiencePerHour(a) ||
      a.durationMs - b.durationMs,
  );

  while (experience < targetExperience) {
    const level = levelForExperience(experience);

    const activity = rankedActivities.find(
      (activity) => requiredLevel(activity) <= level,
    );

    if (!activity) {
      throw new Error(`No activity available at level ${level}`);
    }

    if (activity.experiencePerAction <= 0 || activity.durationMs <= 0) {
      throw new Error(`Invalid activity: ${activity.id}`);
    }

    const remainingExperience = experienceForLevel(level + 1) - experience;

    const actions = Math.ceil(
      remainingExperience / activity.experiencePerAction,
    );

    experience += actions * activity.experiencePerAction;
    durationMs += actions * activity.durationMs;
  }

  return durationMs / MS_PER_HOUR;
}

const gatheringSkills = Object.values(gameContent.skills).filter(
  (skill) => skill.category === "gathering",
);

const MIN_TRAINING_HOURS = 28 * 24;

describe.each(gatheringSkills)("$name progression", (skill) => {
  const activities = Object.values(gameContent.activities).filter(
    (activity): activity is GatheringActivityDefinition =>
      activity.kind === "gathering" && activity.skillId === skill.id,
  );

  const startLevel = skill.initialLevel ?? MIN_SKILL_LEVEL;

  it("has an activity available at the starting level", () => {
    expect(
      activities.some((activity) => requiredLevel(activity) <= startLevel),
    ).toBe(true);
  });

  it("has no cross-skill requirements", () => {
    for (const activity of activities) {
      expect(
        activity.requirements?.every(
          (requirement) => requirement.skillId === skill.id,
        ) ?? true,
        activity.id,
      ).toBe(true);
    }
  });

  it("provides more XP/hour at higher levels", () => {
    const violations: string[] = [];

    for (const lower of activities) {
      for (const higher of activities) {
        if (requiredLevel(higher) <= requiredLevel(lower)) {
          continue;
        }

        const lowerRate = experiencePerHour(lower);
        const higherRate = experiencePerHour(higher);

        if (higherRate <= lowerRate) {
          violations.push(
            `${higher.id} (level ${requiredLevel(higher)}, ` +
              `${higherRate.toFixed(2)} XP/h) must outperform ` +
              `${lower.id} (level ${requiredLevel(lower)}, ` +
              `${lowerRate.toFixed(2)} XP/h)`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("requires sufficient training time to reach level 99", () => {
    const hours = estimateTrainingHours(activities, startLevel);

    expect(
      hours,
      `${skill.name}: ${(hours / 24).toFixed(2)} days to level 99`,
    ).toBeGreaterThanOrEqual(MIN_TRAINING_HOURS);
  });
});
