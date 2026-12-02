import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightForestWraith = {
  id: "fight-forest-wraith",
  kind: "combat",
  name: "Fight Forest Wraith",
  monsterId: "forest-wraith",
} satisfies CombatActivityDefinition;
