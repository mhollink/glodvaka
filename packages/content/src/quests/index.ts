import type { QuestDefinition } from "@glodvaka/domain";
import { theFirstHearth } from "./goldvale/the-first-hearth";
import { toolsOfTheTrade } from "./goldvale/tools-of-the-trade";

export const quests: readonly QuestDefinition[] = [
  theFirstHearth,
  toolsOfTheTrade,
];
