import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { blackstoneColliery } from "./blackstone-colliery";
import { brokenPickMine } from "./broken-pick-mine";
import { cragfangPass } from "./cragfang-pass";
import { forgottenForge } from "./forgotten-forge";
import { ironridgeMine } from "./ironridge-mine";
import { ironwoodGrove } from "./ironwood-grove";
import { stonebriarHills } from "./stonebriar-hills";
import { stonehallRuins } from "./stonehall-ruins";
import { stonepineWoods } from "./stonepine-woods";
export const sites = [
  ironridgeMine,
  blackstoneColliery,
  stonepineWoods,
  ironwoodGrove,
  stonebriarHills,
  cragfangPass,
  brokenPickMine,
  stonehallRuins,
  forgottenForge,
] satisfies ActivitySiteDefinition[];
