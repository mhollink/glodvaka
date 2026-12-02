import type { LocationDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const skarnfell = {
  id: "skarnfell",
  name: "Skarnfell",
  regionId: frosthollow.id,
  facilities: ["hearth"],
} satisfies LocationDefinition;
