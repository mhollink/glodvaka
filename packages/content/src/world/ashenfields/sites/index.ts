import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { charstonePit } from "./charstone-pit";
import { cinderWastes } from "./cinder-wastes";
import { cinderbloomHollow } from "./cinderbloom-hollow";
import { eternalCrucible } from "./eternal-crucible";
import { scorchedCitadel } from "./scorched-citadel";
import { smoulderingPool } from "./smouldering-pool";
import { surtrHollow } from "./surtr-hollow";
export const sites = [
  surtrHollow,
  charstonePit,
  smoulderingPool,
  cinderbloomHollow,
  cinderWastes,
  scorchedCitadel,
  eternalCrucible,
] satisfies ActivitySiteDefinition[];
