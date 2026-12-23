import type { QuestDefinition } from "@glodvaka/domain";
import { standaloneQuests } from "./other";
import { tutorialQuests } from "./tutorials";

export const quests: readonly QuestDefinition[] = [
  ...tutorialQuests,
  ...standaloneQuests,
];
