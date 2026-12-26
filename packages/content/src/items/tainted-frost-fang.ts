import type { ItemDefinition } from "@glodvaka/domain";

export const taintedFrostFang = {
  id: "tainted-frost-fang",
  name: "Tainted Frost Fang",
  category: "artifact",
  description:
    "A frost wolf's fang threaded with dark violet veins that do not fade in the warmth of a hearth.",
  stackable: false,
  icon: { name: "fang", color: "#A68DCB" },
} satisfies ItemDefinition;
