import type { ItemDefinition } from "@glodvaka/domain";

export const pinePlank = {
  value: 45,
  id: "pine-plank",
  category: "plank",
  tier: 4,
  description: "Pale pine boards, their fresh-cut grain still smelling of sap.",
  name: "Pine Plank",
  stackable: false,
  icon: { name: "plank", color: "#D3AB74" },
} satisfies ItemDefinition;
