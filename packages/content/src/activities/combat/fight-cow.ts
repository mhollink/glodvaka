import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightCow = {
  id: "fight-cow",
  kind: "combat",
  name: "Fight Cows",
  monsterId: "cow",
} satisfies CombatActivityDefinition;
