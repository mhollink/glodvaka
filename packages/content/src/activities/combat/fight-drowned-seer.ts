import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightDrownedSeer = {
  id: "fight-drowned-seer",
  kind: "combat",
  name: "Fight Drowned Seer",
  monsterId: "drowned-seer",
} satisfies CombatActivityDefinition;
