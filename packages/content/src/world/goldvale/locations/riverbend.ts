import type { LocationDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const riverbend = {
  id: "riverbend",
  name: "Riverbend",
  regionId: goldvale.id,
  facilities: ["forge"],
} satisfies LocationDefinition;
