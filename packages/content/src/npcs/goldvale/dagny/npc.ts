import type { NpcDefinition } from "@glodvaka/domain";
import { greenhollow } from "../../../world/goldvale/locations/greenhollow";
import { dagnyDialogue } from "./dialogue";

export const dagny = {
  id: "dagny",
  name: "Dagny",
  title: "Sawyer",
  nodeId: greenhollow.id,
  description:
    "An experienced sawyer who judges timber by its grain rather than its size.",
  dialogue: dagnyDialogue,
} satisfies NpcDefinition;
