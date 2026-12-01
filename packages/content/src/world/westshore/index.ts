import type { RegionalContent } from "@glodvaka/domain";
import { locations } from "./locations";
import { westshore } from "./region";
import { routes } from "./routes";
import { sites } from "./sites";

export const westshoreRegion = {
  region: westshore,
  locations,
  sites,
  routes,
} satisfies RegionalContent;
