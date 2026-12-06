import type { GameContent } from "@glodvaka/content";
import type { NpcDefinition } from "@glodvaka/domain";

export function getNpcsAtNode(
    content: GameContent,
    nodeId: string,
): readonly NpcDefinition[] {
    return Object.values(content.npcs)
        .filter((npc) => npc.nodeId === nodeId)
        .sort((first, second) =>
            first.name.localeCompare(second.name),
        );
}