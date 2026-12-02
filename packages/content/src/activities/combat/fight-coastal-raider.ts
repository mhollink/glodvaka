import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightCoastalRaider = {
  id: "fight-coastal-raider",
  kind: "combat",
  name: "Fight Coastal Raider",
  monsterId: "coastal-raider",
} satisfies CombatActivityDefinition;
