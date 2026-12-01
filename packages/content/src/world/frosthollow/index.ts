import type { RegionalContent } from "@glodvaka/domain";
import { locations } from "./locations";
import { frosthollow } from "./region";
import { routes } from "./routes";
import { sites } from "./sites";

export const frosthollowRegion = {
  region: frosthollow,
  locations,
  sites,
  routes,
} satisfies RegionalContent;
