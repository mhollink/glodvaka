import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightFrostWolf = {
  id: "fight-frost-wolf",
  kind: "combat",
  name: "Fight Frost Wolf",
  monsterId: "frost-wolf",
} satisfies CombatActivityDefinition;
