import type { LocationDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const stonehelm = {
  id: "stonehelm",
  name: "Stonehelm",
  regionId: ironridge.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
