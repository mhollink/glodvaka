import type { LocationDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const myrheim = {
  id: "myrheim",
  name: "Myrheim",
  regionId: eldermoor.id,
  facilities: ["bank", "sawmill"],
} satisfies LocationDefinition;
