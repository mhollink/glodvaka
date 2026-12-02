import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightInfernalGuardian = {
  id: "fight-infernal-guardian",
  kind: "combat",
  name: "Fight Infernal Guardian",
  monsterId: "infernal-guardian",
} satisfies CombatActivityDefinition;
