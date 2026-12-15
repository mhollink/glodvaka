import type { ItemDefinition } from "@glodvaka/domain";

export const ashcap = {
  value: 315,
  id: "ashcap",
  category: "mushroom",
  tier: 5,
  description:
    "A dusky mushroom that thrives in ashen soil, untouched by the heat beneath it.",
  name: "Ashcap",
  stackable: false,
  icon: { name: "mushroom", color: "#9B6250" },
} satisfies ItemDefinition;
