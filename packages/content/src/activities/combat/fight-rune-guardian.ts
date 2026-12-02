import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightRuneGuardian = {
  id: "fight-rune-guardian",
  kind: "combat",
  name: "Fight Rune Guardian",
  monsterId: "rune-guardian",
} satisfies CombatActivityDefinition;
