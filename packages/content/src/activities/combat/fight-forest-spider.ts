import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightForestSpider = {
  id: "fight-forest-spider",
  kind: "combat",
  name: "Fight Forest Spider",
  monsterId: "forest-spider",
} satisfies CombatActivityDefinition;
