import type { RegionalContent } from "@glodvaka/domain";

export const ironridgeRegion = {
  region: {
    id: "ironridge",
    name: "Ironridge",
  },
  locations: [
    {
      id: "stonehelm",
      name: "Stonehelm",
      regionId: "ironridge",
      facilities: ["bank"],
    },
  ],
  sites: [],
  routes: [],
} satisfies RegionalContent;
