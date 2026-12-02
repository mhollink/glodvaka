import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { drownedBarrow } from "./drowned-barrow";
import { greywaterCoast } from "./greywater-coast";
import { raidersLanding } from "./raiders-landing";
import { saltwindCove } from "./saltwind-cove";
import { silverstream } from "./silverstream";
import { whitebarkWoods } from "./whitebark-woods";
import { windveilGrove } from "./windveil-grove";
export const sites = [
  windveilGrove,
  whitebarkWoods,
  greywaterCoast,
  saltwindCove,
  silverstream,
  raidersLanding,
  drownedBarrow,
] satisfies ActivitySiteDefinition[];
