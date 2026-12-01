import type { RegionalContent } from "@glodvaka/domain";
import { locations } from "./locations";
import { eldermoor } from "./region";
import { routes } from "./routes";
import { sites } from "./sites";

export const eldermoorRegion = {
  region: eldermoor,
  locations,
  sites,
  routes,
} satisfies RegionalContent;
