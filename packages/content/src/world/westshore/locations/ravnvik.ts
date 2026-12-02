import type { LocationDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const ravnvik = {
  id: "ravnvik",
  name: "Ravnvik",
  regionId: westshore.id,
  facilities: ["bank", "marketplace"],
} satisfies LocationDefinition;
