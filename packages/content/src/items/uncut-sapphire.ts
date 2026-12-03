import type { ItemDefinition } from "@glodvaka/domain";

export const uncutSapphire = {
  id: "uncut-sapphire",
  description:
    "A deep blue gem whose colour recalls the sea beneath a cloudless sky.",
  name: "Uncut Sapphire",
  stackable: false,
  icon: { name: "uncut", color: "#729FE4" },
} satisfies ItemDefinition;
