import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightCinderElemental = {
  id: "fight-cinder-elemental",
  kind: "combat",
  name: "Fight Cinder Elemental",
  monsterId: "cinder-elemental",
} satisfies CombatActivityDefinition;
