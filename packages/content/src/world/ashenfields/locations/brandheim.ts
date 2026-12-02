import type { LocationDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const brandheim = {
  id: "brandheim",
  name: "Brandheim",
  regionId: ashenfields.id,
  facilities: ["bank", "workshop"],
} satisfies LocationDefinition;
