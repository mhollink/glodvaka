import type { LocationDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const havngard = {
  id: "havngard",
  name: "Havngard",
  regionId: westshore.id,
  facilities: ["bank", "altar"],
} satisfies LocationDefinition;
