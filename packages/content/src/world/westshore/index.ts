import type { RegionalContent } from "@runemark/domain";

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
