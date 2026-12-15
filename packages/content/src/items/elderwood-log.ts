import type { ItemDefinition } from "@glodvaka/domain";

export const elderwoodLog = {
  value: 1_220,
  id: "elderwood-log",
  category: "log",
  tier: 7,
  description:
    "Ancient-looking elderwood, its twisted grain whispering of deep forests.",
  name: "Elderwood Log",
  stackable: false,
  icon: { name: "log", color: "#A995C2" },
} satisfies ItemDefinition;
