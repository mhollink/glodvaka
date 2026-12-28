import type { GameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { getQuestStatus } from "./quest-status";

export interface QuestProgressSummary {
  readonly completedQuests: number;
  readonly totalQuests: number;
  readonly earnedQuestPoints: number;
  readonly totalQuestPoints: number;
}

/** Derive points from current content, never from a separately persisted counter. */
export function getQuestProgressSummary(
  state: GameSave,
  content: Pick<GameContent, "quests">,
): QuestProgressSummary {
  const quests = Object.values(content.quests);
  let completedQuests = 0;
  let earnedQuestPoints = 0;
  let totalQuestPoints = 0;

  for (const quest of quests) {
    totalQuestPoints += quest.questPoints;
    if (getQuestStatus(state, quest.id) === "completed") {
      completedQuests++;
      earnedQuestPoints += quest.questPoints;
    }
  }

  return {
    completedQuests,
    totalQuests: quests.length,
    earnedQuestPoints,
    totalQuestPoints,
  };
}
