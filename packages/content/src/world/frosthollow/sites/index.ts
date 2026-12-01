import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { rimewoodForest } from "./rimewood-forest";
import { silverpeakFjord } from "./silverpeak-fjord";
import { silverpeakMine } from "./silverpeak-mine";
import { winterdeepMine } from "./winterdeep-mine";

export const sites = [
  winterdeepMine,
  silverpeakMine,
  rimewoodForest,
  silverpeakFjord,
] satisfies ActivitySiteDefinition[];
