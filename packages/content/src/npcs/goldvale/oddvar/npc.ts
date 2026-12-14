import type { NpcDefinition } from "@glodvaka/domain";
import { riverbend } from "../../../world/goldvale/locations/riverbend";
import { oddvarDialogue } from "./dialogue";

export const oddvar = {
  id: "oddvar",
  name: "Oddvar",
  title: "Metal Merchant",
  nodeId: riverbend.id,
  description:
    "A practical trader who supplies the forge with metals from nearby mines.",
  dialogue: oddvarDialogue,
} satisfies NpcDefinition;
