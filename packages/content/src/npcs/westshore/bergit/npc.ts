import type { NpcDefinition } from "@glodvaka/domain";
import { fiskeby } from "../../../world/westshore/locations/fiskeby";
import { bergitDialogue } from "./dialogue";

export const bergit = {
  id: "bergit",
  name: "Bergit",
  title: "Fishmonger",
  nodeId: fiskeby.id,
  description: "A lively fishmonger who knows the value of the day's catch.",
  dialogue: bergitDialogue,
} satisfies NpcDefinition;
