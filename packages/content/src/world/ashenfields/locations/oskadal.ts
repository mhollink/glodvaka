import type { LocationDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const oskadal = {
  id: "oskadal",
  name: "Oskadal",
  regionId: ashenfields.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
