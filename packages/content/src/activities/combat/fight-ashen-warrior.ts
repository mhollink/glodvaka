import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightAshenWarrior = {
  id: "fight-ashen-warrior",
  kind: "combat",
  name: "Fight Ashen Warrior",
  monsterId: "ashen-warrior",
} satisfies CombatActivityDefinition;
