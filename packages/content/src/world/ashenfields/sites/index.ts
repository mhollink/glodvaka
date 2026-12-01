import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { charstonePit } from "./charstone-pit";
import { cinderbloomHollow } from "./cinderbloom-hollow";
import { smoulderingPool } from "./smouldering-pool";
import { surtrHollow } from "./surtr-hollow";

export const sites = [
  surtrHollow,
  charstonePit,
  smoulderingPool,
  cinderbloomHollow,
] satisfies ActivitySiteDefinition[];
