import type { GameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { meetsQuestObjectives } from "./quest-objectives";

export function isQuestReady(
  state: GameSave,
  questId: string,
  content: GameContent,
): boolean {
  if (!Object.hasOwn(content.quests, questId)) return false;
  const quest = content.quests[questId];
  return quest !== undefined && meetsQuestObjectives(state, quest);
}
