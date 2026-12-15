import type { QuestDefinition } from "@glodvaka/domain";
import { aBurdenWorthCarrying } from "./a-burden-worth-carrying";
import { aFishermansTale } from "./a-fishermans-tale";
import { aHarbourInNeed } from "./a-harbour-in-need";
import { aHearthAgainstTheCold } from "./a-hearth-against-the-cold";
import { aKnotAcrossTheSea } from "./a-knot-across-the-sea";
import { aLanguageOfStone } from "./a-language-of-stone";
import { aMastersMeasure } from "./a-masters-measure";
import { aMealFromTheAsh } from "./a-meal-from-the-ash";
import { aNorthernWarning } from "./a-northern-warning";
import { aPlaceToRemain } from "./a-place-to-remain";
import { aShieldForTheRoad } from "./a-shield-for-the-road";
import { anOfferingRemembered } from "./an-offering-remembered";
import { beneathTheBrokenPick } from "./beneath-the-broken-pick";
import { beyondTheFrozenThrone } from "./beyond-the-frozen-throne";
import { beyondTheGreyHorizon } from "./beyond-the-grey-horizon";
import { embersOfAForgottenAge } from "./embers-of-a-forgotten-age";
import { fireInTheMetal } from "./fire-in-the-metal";
import { fishBeneathTheCinders } from "./fish-beneath-the-cinders";
import { grainOfTheMountain } from "./grain-of-the-mountain";
import { honourAmongThieves } from "./honour-among-thieves";
import { metalThatRemembersWinter } from "./metal-that-remembers-winter";
import { silverUnderSnow } from "./silver-under-snow";
import { stonesThatSpeak } from "./stones-that-speak";
import { theCircleUnbroken } from "./the-circle-unbroken";
import { theCoastWatch } from "./the-coast-watch";
import { theFirstHearth } from "./the-first-hearth";
import { theForgottenBarrow } from "./the-forgotten-barrow";
import { theForgottenForge } from "./the-forgotten-forge";
import { theHerbalistsLedger } from "./the-herbalists-ledger";
import { theKilnNeverSleeps } from "./the-kiln-never-sleeps";
import { theKingWithoutAName } from "./the-king-without-a-name";
import { thePriceOfAPassage } from "./the-price-of-a-passage";
import { theScorchedRecord } from "./the-scorched-record";
import { theSentinelsWatch } from "./the-sentinels-watch";
import { theTideKeepsItsDead } from "./the-tide-keeps-its-dead";
import { theWardensPath } from "./the-wardens-path";
import { theWeightOfIron } from "./the-weight-of-iron";
import { theWhiteSilence } from "./the-white-silence";
import { toolsOfTheTrade } from "./tools-of-the-trade";
import { troubleInThePasture } from "./trouble-in-the-pasture";
import { whispersInStone } from "./whispers-in-stone";
import { wolvesAtTheGate } from "./wolves-at-the-gate";
import { woodOlderThanMemory } from "./wood-older-than-memory";

export const quests: readonly QuestDefinition[] = [
  // Goldvale
  theFirstHearth,
  toolsOfTheTrade,
  aShieldForTheRoad,
  aFishermansTale,
  aBurdenWorthCarrying,
  troubleInThePasture,
  wolvesAtTheGate,
  honourAmongThieves,
  theForgottenBarrow,
  whispersInStone,

  // Frosthollow
  aNorthernWarning,
  aHearthAgainstTheCold,
  silverUnderSnow,
  metalThatRemembersWinter,
  theWhiteSilence,
  theKingWithoutAName,
  beyondTheFrozenThrone,

  // Ironridge
  theWeightOfIron,
  theKilnNeverSleeps,
  aMastersMeasure,
  beneathTheBrokenPick,
  grainOfTheMountain,
  stonesThatSpeak,
  theForgottenForge,

  // Westshore
  aHarbourInNeed,
  thePriceOfAPassage,
  aKnotAcrossTheSea,
  theCoastWatch,
  theTideKeepsItsDead,
  beyondTheGreyHorizon,

  // Eldermoor
  theWardensPath,
  theHerbalistsLedger,
  woodOlderThanMemory,
  anOfferingRemembered,
  aLanguageOfStone,
  theCircleUnbroken,

  // Ashenfields
  aPlaceToRemain,
  aMealFromTheAsh,
  fishBeneathTheCinders,
  fireInTheMetal,
  theSentinelsWatch,
  theScorchedRecord,
  embersOfAForgottenAge,
];
