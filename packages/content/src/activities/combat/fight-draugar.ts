import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightDraugar = {
  id: "fight-draugar",
  kind: "combat",
  name: "Fight Draugar",
  monsterId: "draugar",
} satisfies CombatActivityDefinition;
