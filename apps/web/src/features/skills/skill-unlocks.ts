import type { GameContent } from "@glodvaka/content";
import type {
  ActivityDefinition,
  ItemDefinition,
  SkillId,
} from "@glodvaka/domain";

export type SkillUnlock =
  | {
      readonly kind: "activity";
      readonly activity: ActivityDefinition;
      readonly requiredLevel: number;
    }
  | {
      readonly kind: "item";
      readonly item: ItemDefinition;
      readonly requiredLevel: number;
    };

export function getSkillUnlocks(
  content: GameContent,
  skillId: SkillId,
): readonly SkillUnlock[] {
  const unlocks: SkillUnlock[] = [];

  for (const activity of Object.values(content.activities)) {
    const requirement = activity.requirements?.find(
      (requirement) => requirement.skillId === skillId,
    );

    if (!requirement) continue;

    unlocks.push({
      kind: "activity",
      activity,
      requiredLevel: requirement.level,
    });
  }

  for (const item of Object.values(content.items)) {
    const requirement = item.equipment?.requirements?.find(
      (requirement) => requirement.skillId === skillId,
    );

    if (!requirement) continue;

    unlocks.push({
      kind: "item",
      item,
      requiredLevel: requirement.level,
    });
  }

  return unlocks.toSorted(
    (first, second) =>
      first.requiredLevel - second.requiredLevel ||
      getUnlockName(first).localeCompare(getUnlockName(second)),
  );
}

export function getUnlockName(unlock: SkillUnlock): string {
  return unlock.kind === "activity" ? unlock.activity.name : unlock.item.name;
}
