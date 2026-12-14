import type { NpcDefinition } from "@glodvaka/domain";
import { skjoldvik } from "../../../world/westshore/locations/skjoldvik";
import { knutDialogue } from "./dialogue";

export const knut = {
  id: "knut",
  name: "Knut",
  title: "Shield Captain",
  nodeId: skjoldvik.id,
  description:
    "A former campaigner who now watches the coast for threats to its settlements.",
  dialogue: knutDialogue,
} satisfies NpcDefinition;
