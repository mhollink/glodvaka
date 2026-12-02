import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightDrownedWarrior = {
  id: "fight-drowned-warrior",
  kind: "combat",
  name: "Fight Drowned Warrior",
  monsterId: "drowned-warrior",
} satisfies CombatActivityDefinition;
