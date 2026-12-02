import type { LocationDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const hrafnfell = {
  id: "hrafnfell",
  name: "Hrafnfell",
  regionId: frosthollow.id,
  facilities: ["tannery"],
} satisfies LocationDefinition;
