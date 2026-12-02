import type { LocationDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const northport = {
  id: "northport",
  name: "Northport",
  regionId: westshore.id,
  facilities: ["tavern"],
} satisfies LocationDefinition;
