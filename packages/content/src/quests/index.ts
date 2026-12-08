import type { QuestDefinition } from "@glodvaka/domain";
import { theFirstHearth } from "./the-first-hearth";
import { toolsOfTheTrade } from "./tools-of-the-trade";

export const quests: readonly QuestDefinition[] = [
  theFirstHearth,
  toolsOfTheTrade,
];
