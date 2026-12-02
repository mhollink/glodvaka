import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightMountainWolf = {
  id: "fight-mountain-wolf",
  kind: "combat",
  name: "Fight Mountain Wolf",
  monsterId: "mountain-wolf",
} satisfies CombatActivityDefinition;
