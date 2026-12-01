import type { LocationDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const skjoldvik = {
  id: "skjoldvik",
  name: "Skjoldvik",
  regionId: westshore.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
