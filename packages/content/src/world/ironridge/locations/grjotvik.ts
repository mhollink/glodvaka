import type { LocationDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const grjotvik = {
  id: "grjotvik",
  name: "Grjotvik",
  regionId: ironridge.id,
  facilities: ["bank", "kiln"],
} satisfies LocationDefinition;
