import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightFireJotunn = {
  id: "fight-fire-jotunn",
  kind: "combat",
  name: "Fight Fire Jötunn",
  monsterId: "fire-jotunn",
} satisfies CombatActivityDefinition;
