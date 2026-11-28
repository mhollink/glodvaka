import type { SkillDefinition } from "@runemark/domain";

export const constitution = {
  id: "constitution",
  name: "Constitution",
  category: "combat",
  initialLevel: 10,
  icon: { name: "heart", color: "#D48080" },
} satisfies SkillDefinition;
