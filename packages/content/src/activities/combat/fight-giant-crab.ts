import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightGiantCrab = {
  id: "fight-giant-crab",
  kind: "combat",
  name: "Fight Giant Crab",
  monsterId: "giant-crab",
} satisfies CombatActivityDefinition;
