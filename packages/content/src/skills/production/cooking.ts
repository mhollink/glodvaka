import type { SkillDefinition } from "@runemark/domain";

export const cooking = {
  id: "cooking",
  name: "Cooking",
  category: "production",
  icon: { name: "cooking-pot", color: "#D5AC70" },
} satisfies SkillDefinition;
