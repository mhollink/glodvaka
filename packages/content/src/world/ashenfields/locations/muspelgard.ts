import type { LocationDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const muspelgard = {
  id: "muspelgard",
  name: "Muspelgard",
  regionId: ashenfields.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
