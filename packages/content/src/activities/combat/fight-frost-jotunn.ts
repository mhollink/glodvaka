import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightFrostJotunn = {
  id: "fight-frost-jotunn",
  kind: "combat",
  name: "Fight Frost Jötunn",
  monsterId: "frost-jotunn",
} satisfies CombatActivityDefinition;
