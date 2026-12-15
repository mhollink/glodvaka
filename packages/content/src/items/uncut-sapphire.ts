import type { ItemDefinition } from "@glodvaka/domain";

export const uncutSapphire = {
  value: 315,
  id: "uncut-sapphire",
  category: "gem",
  tier: 3,
  description:
    "A deep blue gem whose colour recalls the sea beneath a cloudless sky.",
  name: "Uncut Sapphire",
  stackable: false,
  icon: { name: "uncut", color: "#729FE4" },
} satisfies ItemDefinition;
