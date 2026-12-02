import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightCorruptedWolf = {
  id: "fight-corrupted-wolf",
  kind: "combat",
  name: "Fight Corrupted Wolf",
  monsterId: "corrupted-wolf",
} satisfies CombatActivityDefinition;
