import type { GameContent } from "@glodvaka/content";
import type { GameSave, NpcDefinition } from "@glodvaka/domain";
import { getQuestJournalEntry } from "@/features/quests/journal-model";

export function getNpcsAtNode(
  content: GameContent,
  nodeId: string,
): readonly NpcDefinition[] {
  return Object.values(content.npcs)
    .filter((npc) => npc.nodeId === nodeId)
    .sort((first, second) => first.name.localeCompare(second.name));
}

/** NPCs offering at least one currently available quest, wherever the player is. */
export function getAvailableQuestNpcIds(
  game: GameSave | null,
  content: GameContent,
): ReadonlySet<string> {
  const npcIds = new Set<string>();
  if (!game) return npcIds;

  for (const quest of Object.values(content.quests)) {
    if (getQuestJournalEntry(game, quest, content).status === "available") {
      npcIds.add(quest.startNpcId);
    }
  }

  return npcIds;
}
