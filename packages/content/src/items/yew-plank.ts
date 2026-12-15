import type { ItemDefinition } from "@glodvaka/domain";

export const yewPlank = {
  value: 293,
  id: "yew-plank",
  category: "plank",
  tier: 5,
  description: "Dark-streaked yew boards, cut from unusually stubborn timber.",
  name: "Yew Plank",
  stackable: false,
  icon: { name: "plank", color: "#A46145" },
} satisfies ItemDefinition;
