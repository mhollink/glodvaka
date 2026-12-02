import type { LocationDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const yggard = {
  id: "yggard",
  name: "Yggard",
  regionId: eldermoor.id,
  facilities: ["tavern", "altar"],
} satisfies LocationDefinition;
