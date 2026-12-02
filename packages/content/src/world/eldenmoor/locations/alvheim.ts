import type { LocationDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const alvheim = {
  id: "alvheim",
  name: "Alvheim",
  regionId: eldermoor.id,
  facilities: ["bank", "runeforge"],
} satisfies LocationDefinition;
