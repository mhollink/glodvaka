import type { QuestDefinition } from "@glodvaka/domain";
import { theFirstHearth } from "./001-the-first-hearth";
import { fuelForTheFire } from "./002-fuel-for-the-fire";
import { toolsOfTheTrade } from "./003-tools-of-the-trade";
import { aShieldForTheRoad } from "./004-a-shield-for-the-road";
import { aFishermansTale } from "./005-a-fishermans-tale";
import { moreThanMorsel } from "./006-more-than-morsel";
import { troubleInThePasture } from "./007-trouble-in-the-pasture";

export const tutorialQuests = [
  theFirstHearth,
  fuelForTheFire,
  toolsOfTheTrade,
  aShieldForTheRoad,
  aFishermansTale,
  moreThanMorsel,
  troubleInThePasture,
] satisfies QuestDefinition[];

export { tutorialCompleted } from "./tutorial-completed";
