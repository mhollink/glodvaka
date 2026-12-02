import type { LocationDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const skeldvik = {
  id: "skeldvik",
  name: "Skeldvik",
  regionId: frosthollow.id,
  facilities: ["bank", "smokehouse"],
} satisfies LocationDefinition;
