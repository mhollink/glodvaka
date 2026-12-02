import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightRogueMiner = {
  id: "fight-rogue-miner",
  kind: "combat",
  name: "Fight Rogue Miner",
  monsterId: "rogue-miner",
} satisfies CombatActivityDefinition;
