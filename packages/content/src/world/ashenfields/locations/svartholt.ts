import type { LocationDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const svartholt = {
  id: "svartholt",
  name: "Svartholt",
  regionId: ashenfields.id,
  facilities: ["altar"],
} satisfies LocationDefinition;
