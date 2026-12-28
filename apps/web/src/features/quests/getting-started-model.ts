import { type GameContent, gameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { getQuestJournalEntry } from "./journal-model";

export const GETTING_STARTED_QUEST_ID = "the-first-hearth";

export function shouldShowGettingStarted(
  game: GameSave | null,
  content: GameContent = gameContent,
): boolean {
  const quest = content.quests[GETTING_STARTED_QUEST_ID];

  return (
    game !== null &&
    quest !== undefined &&
    getQuestJournalEntry(game, quest, content).status === "available"
  );
}
