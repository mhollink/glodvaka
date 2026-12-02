import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightIceTroll = {
  id: "fight-ice-troll",
  kind: "combat",
  name: "Fight Ice Troll",
  monsterId: "ice-troll",
} satisfies CombatActivityDefinition;
