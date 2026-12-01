import type { RegionalContent } from "@glodvaka/domain";
import { locations } from "./locations";
import { ashenfields } from "./region";
import { routes } from "./routes";
import { sites } from "./sites";

export const ashenfieldsRegion = {
  region: ashenfields,
  locations,
  sites,
  routes,
} satisfies RegionalContent;
