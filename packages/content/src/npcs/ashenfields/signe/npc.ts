import type { NpcDefinition } from "@glodvaka/domain";
import { brandheim } from "../../../world/ashenfields/locations/brandheim";
import { signeDialogue } from "./dialogue";

export const signe = {
  id: "signe",
  name: "Signe",
  title: "Tool Merchant",
  nodeId: brandheim.id,
  description:
    "A discerning merchant who values tools suited to Ashenfields' demanding work.",
  dialogue: signeDialogue,
} satisfies NpcDefinition;
