import type { SkillDefinition } from "@runemark/domain";

export const attack = {
  id: "attack",
  name: "Attack",
  category: "combat",
  icon: { name: "swords", color: "#D48080" },
} satisfies SkillDefinition;
