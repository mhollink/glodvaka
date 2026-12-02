import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightHuldra = {
  id: "fight-huldra",
  kind: "combat",
  name: "Fight Huldra",
  monsterId: "huldra",
} satisfies CombatActivityDefinition;
