import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightSnowBear = {
  id: "fight-snow-bear",
  kind: "combat",
  name: "Fight Snow Bear",
  monsterId: "snow-bear",
} satisfies CombatActivityDefinition;
