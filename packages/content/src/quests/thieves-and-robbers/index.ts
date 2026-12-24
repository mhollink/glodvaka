import type { QuestDefinition } from "@glodvaka/domain";
import { honourAmongThieves } from "./001-honour-among-thieves";
import { theSerpentsHead } from "./002-the-serpents-head";
import { theGatheringStorm } from "./003-the-gathering-storm";
import { noSaveHaven } from "./004-no-save-haven";

export const thievesAndRobbers = [
  honourAmongThieves,
  theSerpentsHead,
  theGatheringStorm,
  noSaveHaven,
] satisfies QuestDefinition[];
