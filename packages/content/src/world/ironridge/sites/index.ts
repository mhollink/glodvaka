import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { blackstoneColliery } from "./blackstone-colliery";
import { ironridgeMine } from "./ironridge-mine";
import { ironwoodGrove } from "./ironwood-grove";
import { stonebriarHills } from "./stonebriar-hills";
import { stonepineWoods } from "./stonepine-woods";

export const sites = [
  ironridgeMine,
  blackstoneColliery,
  stonepineWoods,
  ironwoodGrove,
  stonebriarHills,
] satisfies ActivitySiteDefinition[];
