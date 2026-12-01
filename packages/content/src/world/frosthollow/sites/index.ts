import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { reimwoodForest } from "./reimwood-forest";
import { silverpeakFjord } from "./silverpeak-fjord";
import { silverpeakMine } from "./silverpeak-mine";
import { winterdeepMine } from "./winterdeep-mine";

export const sites = [
  winterdeepMine,
  silverpeakMine,
  reimwoodForest,
  silverpeakFjord,
] satisfies ActivitySiteDefinition[];
