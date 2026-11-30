import type { SkillDefinition } from "@runemark/domain";
import { skillColors } from "../skill-colors";

export const smithing = {
  id: "smithing",
  name: "Smithing",
  category: "production",
  icon: { name: "anvil", color: skillColors.production },
} satisfies SkillDefinition;
