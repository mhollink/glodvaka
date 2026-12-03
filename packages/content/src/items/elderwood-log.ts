import type { ItemDefinition } from "@glodvaka/domain";

export const elderwoodLog = {
  id: "elderwood-log",
  description:
    "Ancient-looking elderwood, its twisted grain whispering of deep forests.",
  name: "Elderwood Log",
  stackable: false,
  icon: { name: "log", color: "#A995C2" },
} satisfies ItemDefinition;
