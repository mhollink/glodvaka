import { gameContent } from "@runemark/content";
import type { SkillId } from "@runemark/domain";
import { GameIcon } from "../icons/GameIcon";

interface Props {
  readonly skillId: SkillId;
  readonly size?: number | string;
}

export function SkillIcon({ skillId, size = 24 }: Props) {
  const skill = gameContent.skills[skillId];

  return <GameIcon icon={skill?.icon} size={size} />;
}
