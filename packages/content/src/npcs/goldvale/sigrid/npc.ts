import type {NpcDefinition} from "@glodvaka/domain";
import {sigridDialogue} from "./dialogue";
import {oakridgeWoods} from "../../../world/goldvale/sites/oakridge-woods";

export const sigrid = {
    id: "sigrid",
    name: "Sigrid",
    title: "Woodworker",
    nodeId: oakridgeWoods.id,
    description:
        "A practical craftswoman who knows Goldvale’s forests and the timber they provide.",
    dialogue: sigridDialogue,
} satisfies NpcDefinition;
