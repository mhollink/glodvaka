import type { NpcDefinition } from "@glodvaka/domain";
import { sundby } from "../../../world/westshore/locations/sundby";
import { aegirDialogue } from "./dialogue";

export const aegir = {
  id: "aegir",
  name: "Aegir",
  title: "Master Brewer",
  nodeId: sundby.id,
  description:
    "An experienced brewer who experiments with ingredients brought from across Westshore.",
  dialogue: aegirDialogue,
} satisfies NpcDefinition;
