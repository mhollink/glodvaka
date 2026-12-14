import type { NpcDefinition } from "@glodvaka/domain";
import { ashenfieldsNpcs } from "./ashenfields";
import { eldermoorNpcs } from "./eldermoor";
import { frosthollowNpcs } from "./frosthollow";
import { goldvaleNpcs } from "./goldvale";
import { ironridgeNpcs } from "./ironridge";
import { westshoreNpcs } from "./westshore";

export const npcs = [
  ...goldvaleNpcs,
  ...frosthollowNpcs,
  ...ironridgeNpcs,
  ...westshoreNpcs,
  ...eldermoorNpcs,
  ...ashenfieldsNpcs,
] satisfies NpcDefinition[];
