import type { NpcDefinition } from "@glodvaka/domain";
import { oldBarrow } from "../../../world/goldvale/sites/old-barrow";
import { hrothgarDialogue } from "./dialogue";

export const hrothgar = {
  id: "hrothgar",
  name: "Hrothgar",
  title: "Grave Watcher",
  nodeId: oldBarrow.id,
  description:
    "An uneasy watcher who remembers the offerings once left outside the Old Barrow.",
  dialogue: hrothgarDialogue,
} satisfies NpcDefinition;
