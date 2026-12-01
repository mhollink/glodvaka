import type { LocationDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const stormvale = {
  id: "stormvale",
  name: "Stormvale",
  regionId: frosthollow.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
