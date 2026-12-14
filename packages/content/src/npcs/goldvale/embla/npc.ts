import type { NpcDefinition } from "@glodvaka/domain";
import { sunmeadMeadows } from "../../../world/goldvale/sites/sunmead-meadows";
import { emblaDialogue } from "./dialogue";

export const embla = {
  id: "embla",
  name: "Embla",
  title: "Berry Picker",
  nodeId: sunmeadMeadows.id,
  description:
    "An observant gatherer who knows where Goldvale's wild berries grow.",
  dialogue: emblaDialogue,
} satisfies NpcDefinition;
