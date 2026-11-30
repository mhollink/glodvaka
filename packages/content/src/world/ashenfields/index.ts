import type { RegionalContent } from "@glodvaka/domain";

export const ashenfieldsRegion = {
  region: {
    id: "ashenfields",
    name: "Ashenfields",
  },
  locations: [
    {
      id: "redfen",
      name: "Redfen",
      regionId: "ashenfields",
      facilities: ["bank"],
    },
  ],
  sites: [],
  routes: [],
} satisfies RegionalContent;
