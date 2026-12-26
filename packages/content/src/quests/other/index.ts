import type { QuestDefinition } from "@glodvaka/domain";
import { aBurdenWorthCarrying } from "./a-burden-worth-carrying";
import { aForagersEye } from "./a-foragers-eye";
import { aHearthAgainstTheCold } from "./a-hearth-against-the-cold";
import { aKnotAcrossTheSea } from "./a-knot-across-the-sea";
import { aMealFromTheAsh } from "./a-meal-from-the-ash";
import { aStrongerHand } from "./a-stronger-hand";
import { aWebbedPath } from "./a-webbed-path";
import { borrowedByTheTide } from "./borrowed-by-the-tide";
import { theKilnNeverSleeps } from "./the-kiln-never-sleeps";

export const standaloneQuests = [
  aBurdenWorthCarrying,
  aWebbedPath,
  aStrongerHand,
  aHearthAgainstTheCold,
  theKilnNeverSleeps,
  aKnotAcrossTheSea,
  borrowedByTheTide,
  aForagersEye,
  aMealFromTheAsh,
] satisfies QuestDefinition[];
