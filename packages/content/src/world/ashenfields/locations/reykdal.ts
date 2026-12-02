import type { LocationDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const reykdal = {
  id: "reykdal",
  name: "Reykdal",
  regionId: ashenfields.id,
  facilities: ["hearth"],
} satisfies LocationDefinition;
