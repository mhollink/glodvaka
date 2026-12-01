import type { LocationDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const redfen = {
  id: "redfen",
  name: "Redfen",
  regionId: ashenfields.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
