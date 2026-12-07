import type { LocationDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const greenhollow = {
  id: "greenhollow",
  name: "Greenhollow",
  regionId: goldvale.id,
  facilities: ["tannery"],
} satisfies LocationDefinition;
