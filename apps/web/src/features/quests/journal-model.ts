import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import { getQuestStatus } from "@glodvaka/engine";

export type QuestFilter = "all" | "discovered" | "active";

export function getJournalQuests(
  game: GameSave,
  quests: readonly QuestDefinition[],
  filter: QuestFilter,
): readonly QuestDefinition[] {
  return quests.filter((quest) => {
    const status = getQuestStatus(game, quest.id);
    switch (filter) {
      case "all":
        return true;
      case "discovered":
        return status !== "not-started";
      case "active":
        return status === "active";
      default:
        return false;
    }
  });
}
