import type { RegionalContent } from "@glodvaka/domain";
import { locations } from "./locations";
import { ironridge } from "./region";
import { routes } from "./routes";
import { sites } from "./sites";

export const ironridgeRegion = {
  region: ironridge,
  locations,
  sites,
  routes,
} satisfies RegionalContent;
