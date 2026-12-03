import type { ItemDefinition } from "@glodvaka/domain";

export const valerian = {
  id: "valerian",
  description:
    "A fragrant root carried by travellers hoping for a quiet night's sleep.",
  name: "Valerian",
  stackable: false,
  icon: { name: "leafy-green", color: "#B7A2C9" },
} satisfies ItemDefinition;
