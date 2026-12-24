import type { QuestDefinition } from "@glodvaka/domain";
import { anUnnaturalHunger } from "./an-unnatural-hunger";
import { standaloneQuests } from "./other";
import { theLegacyOfTheForge } from "./the-legacy-of-the-forge";
import { theUnrestless } from "./the-unrestless";
import { thievesAndRobbers } from "./thieves-and-robbers";
import { tutorialQuests } from "./tutorials";

export const quests: readonly QuestDefinition[] = [
  ...tutorialQuests,
  ...thievesAndRobbers,
  ...anUnnaturalHunger,
  ...theUnrestless,
  ...theLegacyOfTheForge,
  ...standaloneQuests,
];
