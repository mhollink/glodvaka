import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightHrimnir = {
  id: "fight-hrimnir",
  kind: "combat",
  name: "Fight Hrímnir, the Eternal Frost",
  monsterId: "hrimnir",
} satisfies CombatActivityDefinition;
