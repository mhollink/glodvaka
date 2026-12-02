import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightGrjotarr = {
  id: "fight-grjotarr",
  kind: "combat",
  name: "Fight Grjótarr, the Mountain King",
  monsterId: "grjotarr",
} satisfies CombatActivityDefinition;
