import type { QuestDefinition } from "@glodvaka/domain";
import { theFirstHearth } from "./001-the-first-hearth";
import { fuelForTheFire } from "./002-fuel-for-the-fire";
import { toolsOfTheTrade } from "./003-tools-of-the-trade";

export const tutorialQuests = [
  theFirstHearth,
  fuelForTheFire,
  toolsOfTheTrade,
] satisfies QuestDefinition[];
