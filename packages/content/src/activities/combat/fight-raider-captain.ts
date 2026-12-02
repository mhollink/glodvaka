import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightRaiderCaptain = {
  id: "fight-raider-captain",
  kind: "combat",
  name: "Fight Raider Captain",
  monsterId: "raider-captain",
} satisfies CombatActivityDefinition;
