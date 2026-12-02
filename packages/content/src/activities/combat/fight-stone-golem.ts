import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightStoneGolem = {
  id: "fight-stone-golem",
  kind: "combat",
  name: "Fight Stone Golem",
  monsterId: "stone-golem",
} satisfies CombatActivityDefinition;
