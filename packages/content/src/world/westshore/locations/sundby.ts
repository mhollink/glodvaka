import type { LocationDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const sundby = {
  id: "sundby",
  name: "Sundby",
  regionId: westshore.id,
  facilities: ["bank", "brewery"],
} satisfies LocationDefinition;
