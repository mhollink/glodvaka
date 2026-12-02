import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightCaveTroll = {
  id: "fight-cave-troll",
  kind: "combat",
  name: "Fight Cave Troll",
  monsterId: "cave-troll",
} satisfies CombatActivityDefinition;
