import type { LootTableDefinition } from "@glodvaka/domain";
import { fixedDrop } from "./loot-builders";

export const woodcuttingRoots = {
  id: "woodcutting-roots",
  kind: "conditional",
  oneIn: 300,
  success: fixedDrop("root-of-yggdrasil"),
  failure: { kind: "nothing" },
} satisfies LootTableDefinition;
