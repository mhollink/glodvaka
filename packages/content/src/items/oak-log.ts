import type { ItemDefinition } from "@glodvaka/domain";

export const oakLog = {
  value: 10,
  id: "oak-log",
  category: "log",
  tier: 2,
  description: "Heavy oak timber with a grain shaped by many patient winters.",
  name: "Oak Log",
  stackable: false,
  icon: { name: "log", color: "#AD8257" },
} satisfies ItemDefinition;
