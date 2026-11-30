import type { LocationDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const eldenvik = {
  id: "eldenvik",
  name: "Eldenvik",
  regionId: goldvale.id,
  facilities: ["bank", "hearth", "forge", "workshop", "loom"],
} satisfies LocationDefinition;
