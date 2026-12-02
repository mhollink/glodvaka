import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightMountainBandit = {
  id: "fight-mountain-bandit",
  kind: "combat",
  name: "Fight Mountain Bandit",
  monsterId: "mountain-bandit",
} satisfies CombatActivityDefinition;
