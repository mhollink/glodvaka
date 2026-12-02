import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightAncientTreant = {
  id: "fight-ancient-treant",
  kind: "combat",
  name: "Fight Ancient Treant",
  monsterId: "ancient-treant",
} satisfies CombatActivityDefinition;
