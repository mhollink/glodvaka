import type { ItemDefinition } from "@glodvaka/domain";

export const seaLettuce = {
  value: 7,
  id: "sea-lettuce",
  category: "seaweed",
  tier: 1,
  description:
    "Thin green seaweed, crisp and bright with the tang of the coast.",
  name: "Sea Lettuce",
  stackable: false,
  icon: { name: "sprout", color: "#81B86B" },
} satisfies ItemDefinition;
