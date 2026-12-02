import type { LocationDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const vintergard = {
  id: "vintergard",
  name: "Vintergard",
  regionId: frosthollow.id,
  facilities: ["hearth", "forge"],
} satisfies LocationDefinition;
