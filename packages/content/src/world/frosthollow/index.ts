import type { RegionalContent } from "@runemark/domain";

export const frosthollowRegion = {
  region: {
    id: "frosthollow",
    name: "Frosthollow",
  },
  locations: [
    {
      id: "stormvale",
      name: "Stormvale",
      regionId: "frosthollow",
      facilities: ["bank"],
    },
  ],
  sites: [],
  routes: [],
} satisfies RegionalContent;
