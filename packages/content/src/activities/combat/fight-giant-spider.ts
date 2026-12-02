import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightGiantSpider = {
  id: "fight-giant-spider",
  kind: "combat",
  name: "Fight Giant Spider",
  monsterId: "giant-spider",
} satisfies CombatActivityDefinition;
