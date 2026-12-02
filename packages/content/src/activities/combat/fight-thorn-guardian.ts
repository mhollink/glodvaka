import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightThornGuardian = {
  id: "fight-thorn-guardian",
  kind: "combat",
  name: "Fight Thorn Guardian",
  monsterId: "thorn-guardian",
} satisfies CombatActivityDefinition;
