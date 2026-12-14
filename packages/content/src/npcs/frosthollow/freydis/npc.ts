import type { NpcDefinition } from "@glodvaka/domain";
import { stormvale } from "../../../world/frosthollow/locations/stormvale";
import { freydisDialogue } from "./dialogue";

export const freydis = {
  id: "freydis",
  name: "Freydis",
  title: "Warden of the North",
  nodeId: stormvale.id,
  description:
    "A disciplined warden who watches over Frosthollow's settlements and mountain roads.",
  dialogue: freydisDialogue,
} satisfies NpcDefinition;
