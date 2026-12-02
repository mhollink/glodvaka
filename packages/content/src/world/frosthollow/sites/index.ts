import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frozenThrone } from "./frozen-throne";
import { jotunsRest } from "./jotuns-rest";
import { rimewoodForest } from "./rimewood-forest";
import { silverpeakFjord } from "./silverpeak-fjord";
import { silverpeakMine } from "./silverpeak-mine";
import { winterdeepMine } from "./winterdeep-mine";
import { winterfangCavern } from "./winterfang-cavern";
export const sites = [
  winterdeepMine,
  silverpeakMine,
  rimewoodForest,
  silverpeakFjord,
  winterfangCavern,
  jotunsRest,
  frozenThrone,
] satisfies ActivitySiteDefinition[];
