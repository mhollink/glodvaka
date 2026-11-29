import type { RegionalContent } from "@runemark/domain";
import { ashenfieldsRegion } from "./ashenfields";
import { regionConnections } from "./connections";
import { eldermoorRegion } from "./eldenmoor";
import { frosthollowRegion } from "./frosthollow";
import { goldvaleRegion } from "./goldvale";
import { ironridgeRegion } from "./ironridge";
import { westshoreRegion } from "./westshore";

const world: readonly RegionalContent[] = [
  goldvaleRegion,
  frosthollowRegion,
  ironridgeRegion,
  westshoreRegion,
  eldermoorRegion,
  ashenfieldsRegion,
];

export const regions = world.map((content) => content.region);
export const locations = world.flatMap((content) => content.locations);
export const sites = world.flatMap((content) => content.sites);
export const routes = [
  ...world.flatMap((content) => content.routes),
  ...regionConnections,
];
