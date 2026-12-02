import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightVarkadr = {
  id: "fight-varkadr",
  kind: "combat",
  name: "Fight Varkaðr, the Ashen King",
  monsterId: "varkadr",
} satisfies CombatActivityDefinition;
