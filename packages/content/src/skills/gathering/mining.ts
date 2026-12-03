import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const mining = {
  id: "mining",
  name: "Mining",
  category: "gathering",
  icon: { name: "mining", color: skillColors.gathering },
} satisfies SkillDefinition;
