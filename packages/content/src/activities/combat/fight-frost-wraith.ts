import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightFrostWraith = {
  id: "fight-frost-wraith",
  kind: "combat",
  name: "Fight Frost Wraith",
  monsterId: "frost-wraith",
} satisfies CombatActivityDefinition;
