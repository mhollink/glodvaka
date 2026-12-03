import type { ItemDefinition } from "@glodvaka/domain";

export const seaLettuce = {
  id: "sea-lettuce",
  description:
    "Thin green seaweed, crisp and bright with the tang of the coast.",
  name: "Sea Lettuce",
  stackable: false,
  icon: { name: "sprout", color: "#81B86B" },
} satisfies ItemDefinition;
