import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightAshHound = {
  id: "fight-ash-hound",
  kind: "combat",
  name: "Fight Ash Hound",
  monsterId: "ash-hound",
} satisfies CombatActivityDefinition;
