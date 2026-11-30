import { gameContent } from "@glodvaka/content";
import type { ActivityDefinition } from "@glodvaka/domain";
import { guaranteedDrops } from "@glodvaka/engine";
import { LuSwords } from "react-icons/lu";
import { ItemIcon } from "@/shared/components/ItemIcon";
import { SkillIcon } from "@/shared/components/SkillIcon";

interface Props {
  readonly activity: ActivityDefinition;
  readonly size?: number;
}

export function ActivityIcon({ activity, size = 32 }: Props) {
  if (activity.kind === "combat") {
    return <LuSwords size={size} aria-hidden />;
  }

  const outputs =
    activity.kind === "production"
      ? activity.outputs
      : guaranteedDrops(activity.rewards, gameContent);

  const first = outputs[0];

  return first ? (
    <ItemIcon itemId={first.itemId} size={size} />
  ) : (
    <SkillIcon skillId={activity.skillId} size={size} />
  );
}
