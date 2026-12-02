import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightRaiderArcher = {
  id: "fight-raider-archer",
  kind: "combat",
  name: "Fight Raider Archer",
  monsterId: "raider-archer",
} satisfies CombatActivityDefinition;
