import type { GameSave, QuestProgress, QuestStatus } from "@glodvaka/domain";

export function getQuestProgress(
  state: GameSave,
  questId: string,
): QuestProgress | undefined {
  return Object.hasOwn(state.quests, questId)
    ? state.quests[questId]
    : undefined;
}

export function getQuestStatus(state: GameSave, questId: string): QuestStatus {
  return getQuestProgress(state, questId)?.status ?? "not-started";
}
