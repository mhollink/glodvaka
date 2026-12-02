import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightMountainBear = {
  id: "fight-mountain-bear",
  kind: "combat",
  name: "Fight Mountain Bear",
  monsterId: "mountain-bear",
} satisfies CombatActivityDefinition;
