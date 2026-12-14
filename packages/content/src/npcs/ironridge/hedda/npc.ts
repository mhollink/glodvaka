import type { NpcDefinition } from "@glodvaka/domain";
import { stonehelm } from "../../../world/ironridge/locations/stonehelm";
import { heddaDialogue } from "./dialogue";

export const hedda = {
  id: "hedda",
  name: "Hedda",
  title: "Ore Merchant",
  nodeId: stonehelm.id,
  description:
    "A shrewd trader who buys and sells the products of Ironridge's mines.",
  dialogue: heddaDialogue,
} satisfies NpcDefinition;
