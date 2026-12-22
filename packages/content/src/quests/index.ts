import type { QuestDefinition } from "@glodvaka/domain";
import { tutorialQuests } from "./tutorials";

export const quests: readonly QuestDefinition[] = [...tutorialQuests];
