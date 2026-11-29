import type { RegionalContent } from "@runemark/domain";
import { regionConnections } from "./connections";
import { goldvaleRegion } from "./goldvale";
import { xyzRegion } from "./xyz";

const world: readonly RegionalContent[] = [goldvaleRegion, xyzRegion];

export const regions = world.map((content) => content.region);
export const locations = world.flatMap((content) => content.locations);
export const sites = world.flatMap((content) => content.sites);
export const routes = [
  ...world.flatMap((content) => content.routes),
  ...regionConnections,
];
