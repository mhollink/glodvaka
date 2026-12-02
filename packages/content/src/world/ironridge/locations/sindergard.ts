import type { LocationDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const sindergard = {
  id: "sindergard",
  name: "Sindergard",
  regionId: ironridge.id,
  facilities: ["bank", "forge"],
} satisfies LocationDefinition;
