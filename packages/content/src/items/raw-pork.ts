import type { ItemDefinition } from "@glodvaka/domain";

export const rawPork = {
  id: "raw-pork",
  description: "Fresh pork from a wild boar, promising a hearty meal.",
  name: "Raw Pork",
  stackable: false,
  icon: { name: "meat", color: "#DD929F" },
} satisfies ItemDefinition;
