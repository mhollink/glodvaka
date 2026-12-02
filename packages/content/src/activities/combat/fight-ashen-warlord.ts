import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightAshenWarlord = {
  id: "fight-ashen-warlord",
  kind: "combat",
  name: "Fight Ashen Warlord",
  monsterId: "ashen-warlord",
} satisfies CombatActivityDefinition;
