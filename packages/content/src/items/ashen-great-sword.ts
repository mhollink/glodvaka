import type { ItemDefinition } from "@glodvaka/domain";

export const ashenGreatSword = {
  value: 45_000,
  id: "ashen-great-sword",
  category: "weapon",
  tier: 7,
  description:
    "A scorched greatsword whose dark edge looks as though it survived a falling star.",
  name: "Ashen Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3600,
    bonuses: { maxHit: 45, accuracy: 0.06 },
    requirements: [
      { skillId: "attack", level: 75 },
      { skillId: "strength", level: 75 },
    ],
  },
} satisfies ItemDefinition;
