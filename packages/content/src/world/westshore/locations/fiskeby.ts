import type { LocationDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const fiskeby = {
  id: "fiskeby",
  name: "Fiskeby",
  regionId: westshore.id,
  facilities: ["smokehouse"],
} satisfies LocationDefinition;
