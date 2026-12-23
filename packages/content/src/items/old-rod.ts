import type { ItemDefinition } from "@glodvaka/domain";

export const oldRod = {
  id: "old-rod",
  name: "Old Rod",
  category: "tool",
  description:
    "A crooked rod with a carefully mended line. It has weathered many quiet mornings beside the Elden River.",
  stackable: false,
  icon: { name: "fishingRod", color: "#9D8F60" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "fishing",
    toolType: "fishing-rod",
    tier: 0,
    requirements: [{ skillId: "fishing", level: 1 }],
  },
} satisfies ItemDefinition;
