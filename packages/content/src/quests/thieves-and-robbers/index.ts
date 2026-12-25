import type { QuestDefinition } from "@glodvaka/domain";
import { honourAmongThieves } from "./001-honour-among-thieves";
import { theSerpentsHead } from "./002-the-serpents-head";
import { theGatheringStorm } from "./003-the-gathering-storm";
import { noSafeHaven } from "./004-no-safe-haven";

export const thievesAndRobbers = [
  honourAmongThieves,
  theSerpentsHead,
  theGatheringStorm,
  noSafeHaven,
] satisfies QuestDefinition[];
