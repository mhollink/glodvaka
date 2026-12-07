import type { LocationDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const oakridge = {
  id: "oakridge",
  name: "Oakridge",
  regionId: goldvale.id,
  facilities: ["sawmill", "workshop"],
} satisfies LocationDefinition;
