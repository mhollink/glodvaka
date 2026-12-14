import type { NpcDefinition } from "@glodvaka/domain";
import { ravnvik } from "../../../world/westshore/locations/ravnvik";
import { viggoDialogue } from "./dialogue";

export const viggo = {
  id: "viggo",
  name: "Viggo",
  title: "Coin Keeper",
  nodeId: ravnvik.id,
  description:
    "A reserved custodian who keeps a careful account of the town's wealth.",
  dialogue: viggoDialogue,
} satisfies NpcDefinition;
