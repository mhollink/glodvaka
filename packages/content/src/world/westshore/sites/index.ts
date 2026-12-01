import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { greywaterCoast } from "./greywater-coast";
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
] satisfies ActivitySiteDefinition[];
