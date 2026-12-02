import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { duskgrove } from "./duskgrove";
import { elderwild } from "./elderwild";
import { forgottenCircle } from "./forgotten-circle";
import { hollowrootSanctuary } from "./hollowroot-sanctuary";
import { moonveilQuarry } from "./moonveil-quarry";
import { mossveilWoods } from "./mossveil-woods";
import { mosswater } from "./mosswater";
import { stillwater } from "./stillwater";
export const sites = [
  moonveilQuarry,
  elderwild,
  mossveilWoods,
  duskgrove,
  mosswater,
  stillwater,
  hollowrootSanctuary,
  forgottenCircle,
] satisfies ActivitySiteDefinition[];
