import type { ItemDefinition } from "@runemark/domain";

export const cookedPork = {
  id: "cooked-pork",
  name: "Pork",
  stackable: false,
  icon: { name: "meat", color: "#D49B88" },
} satisfies ItemDefinition;
