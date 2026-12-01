import type { LocationDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const thornbridge = {
  id: "thornbridge",
  name: "Thornbridge",
  regionId: eldermoor.id,
  facilities: ["bank"],
} satisfies LocationDefinition;
