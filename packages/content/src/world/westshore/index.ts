import type { RegionalContent } from "@glodvaka/domain";

export const westshoreRegion = {
  region: {
    id: "westshore",
    name: "Westshore",
  },
  locations: [
    {
      id: "northport",
      name: "Northport",
      regionId: "westshore",
      facilities: ["bank"],
    },
  ],
  sites: [],
  routes: [],
} satisfies RegionalContent;
