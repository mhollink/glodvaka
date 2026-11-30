import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightGreyWolf = {
  id: "fight-grey-wolf",
  kind: "combat",
  name: "Fight Grey Wolves",
  monsterId: "grey-wolf",
} satisfies CombatActivityDefinition;
