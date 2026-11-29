import type { RegionalContent } from "@runemark/domain";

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
