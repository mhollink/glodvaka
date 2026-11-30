import { gameContent } from "@glodvaka/content";
import type { SkillCategory } from "@glodvaka/domain";

interface CategoryDefinition {
  readonly id: SkillCategory;
  readonly label: string;
}

const categories: readonly CategoryDefinition[] = [
  { id: "gathering", label: "Gathering" },
  { id: "production", label: "Production" },
  { id: "combat", label: "Combat" },
  { id: "support", label: "Support" },
];

export const skillCategories = categories
  .map((category) => ({
    ...category,
    skills: Object.values(gameContent.skills)
      .filter((skill) => skill.category === category.id)
      .sort((first, second) => first.name.localeCompare(second.name)),
  }))
  .filter((category) => category.skills.length > 0);
