import type { ItemDefinition } from "@glodvaka/domain";

export const huldrasCrown = {
  value: 2_500,
  id: "huldras-crown",
  category: "mushroom",
  tier: 7,
  description:
    "A strange woodland crown, beautiful enough to invite questions better left unanswered.",
  name: "Huldra's Crown",
  stackable: false,
  icon: { name: "mushroom", color: "#BDA567" },
} satisfies ItemDefinition;
