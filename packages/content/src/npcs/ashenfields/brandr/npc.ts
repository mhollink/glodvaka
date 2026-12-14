import type { NpcDefinition } from "@glodvaka/domain";
import { brandheim } from "../../../world/ashenfields/locations/brandheim";
import { brandrDialogue } from "./dialogue";

export const brandr = {
  id: "brandr",
  name: "Brandr",
  title: "Master Artificer",
  nodeId: brandheim.id,
  description:
    "An inventive craftsman who experiments with rare materials and precise fittings.",
  dialogue: brandrDialogue,
} satisfies NpcDefinition;
