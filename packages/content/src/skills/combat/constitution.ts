import type { SkillDefinition } from "@runemark/domain";
import { skillColors } from "../skill-colors";

export const constitution = {
  id: "constitution",
  name: "Constitution",
  category: "combat",
  initialLevel: 10,
  icon: { name: "heart", color: skillColors.combat },
} satisfies SkillDefinition;
