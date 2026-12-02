import type { CombatActivityDefinition } from "@glodvaka/domain";

export const fightAshenMarksman = {
  id: "fight-ashen-marksman",
  kind: "combat",
  name: "Fight Ashen Marksman",
  monsterId: "ashen-marksman",
} satisfies CombatActivityDefinition;
