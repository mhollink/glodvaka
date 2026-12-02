import {
  experienceForLevel,
  levelForExperience,
  MAX_SKILL_LEVEL,
  MIN_SKILL_LEVEL,
  type ProductionActivityDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { gameContent } from "./index";

const MS_PER_HOUR = 3_600_000;

function experiencePerHour(activity: ProductionActivityDefinition): number {
  return (activity.experiencePerAction * MS_PER_HOUR) / activity.durationMs;
}

function requiredLevel(activity: ProductionActivityDefinition): number {
  return (
    activity.requirements?.find((r) => r.skillId === activity.skillId)?.level ??
    MIN_SKILL_LEVEL
  );
}

function estimateTrainingDays(
  activities: readonly ProductionActivityDefinition[],
): number {
  const ranked = [...activities].sort(
    (a, b) => experiencePerHour(b) - experiencePerHour(a),
  );
  const target = experienceForLevel(MAX_SKILL_LEVEL);
  let xp = experienceForLevel(MIN_SKILL_LEVEL);
  let ms = 0;
  while (xp < target) {
    const level = levelForExperience(xp);
    const best = ranked.find((activity) => requiredLevel(activity) <= level);
    if (!best || best.experiencePerAction <= 0 || best.durationMs <= 0) {
      throw new Error(`No valid production activity at level ${level}`);
    }
    const actions = Math.ceil(
      (experienceForLevel(level + 1) - xp) / best.experiencePerAction,
    );
    xp += actions * best.experiencePerAction;
    ms += actions * best.durationMs;
  }
  return ms / (24 * MS_PER_HOUR);
}

const cases = [
  { skill: "smithing", gathering: "mining", minDays: 19, maxDays: 21 },
  { skill: "woodworking", gathering: "woodcutting", minDays: 18, maxDays: 21 },
  { skill: "cooking", gathering: "fishing", minDays: 18, maxDays: 22 },
] as const;

describe.each(cases)(
  "$skill production balance",
  ({ skill, gathering, minDays, maxDays }) => {
    const activities = Object.values(gameContent.activities).filter(
      (activity): activity is ProductionActivityDefinition =>
        activity.kind === "production" && activity.skillId === skill,
    );

    it("provides a starting recipe and valid item references", () => {
      expect(activities.some((activity) => requiredLevel(activity) === 1)).toBe(
        true,
      );
      for (const activity of activities) {
        expect(activity.durationMs, activity.id).toBeGreaterThan(0);
        expect(activity.experiencePerAction, activity.id).toBeGreaterThan(0);
        for (const entry of [...activity.inputs, ...activity.outputs]) {
          expect(gameContent.items[entry.itemId], activity.id).toBeDefined();
          expect(
            Number.isSafeInteger(entry.quantity) && entry.quantity > 0,
            activity.id,
          ).toBe(true);
        }
      }
    });

    it("does not reduce raw XP/hour when a higher level recipe unlocks", () => {
      for (const lower of activities) {
        for (const higher of activities) {
          if (requiredLevel(higher) <= requiredLevel(lower)) continue;
          expect(
            experiencePerHour(higher),
            `${higher.id} vs ${lower.id}`,
          ).toBeGreaterThanOrEqual(experiencePerHour(lower));
        }
      }
    });

    it("has a faster best available raw XP rate than the corresponding gathering skill", () => {
      const gatheringActivities = Object.values(gameContent.activities).filter(
        (activity) =>
          activity.kind === "gathering" && activity.skillId === gathering,
      );
      expect(gatheringActivities.length).toBeGreaterThan(0);
      for (let level = MIN_SKILL_LEVEL; level <= MAX_SKILL_LEVEL; level++) {
        const productionRate = Math.max(
          ...activities
            .filter((a) => requiredLevel(a) <= level)
            .map(experiencePerHour),
        );
        const gatheringRate = Math.max(
          ...gatheringActivities
            .filter(
              (a) =>
                a.kind === "gathering" &&
                (a.requirements?.find((r) => r.skillId === gathering)?.level ??
                  1) <= level,
            )
            .map((a) =>
              a.kind === "gathering"
                ? (a.experiencePerAction * MS_PER_HOUR) / a.durationMs
                : 0,
            ),
        );
        expect(productionRate, `Level ${level}`).toBeGreaterThan(gatheringRate);
      }
    });

    it("meets the target active production time to level 99 with supplied materials", () => {
      const days = estimateTrainingDays(activities);
      expect(days).toBeGreaterThanOrEqual(minDays);
      expect(days).toBeLessThanOrEqual(maxDays);
    });
  },
);
