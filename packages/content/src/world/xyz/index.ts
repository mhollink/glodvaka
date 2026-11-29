import type { RegionalContent } from "@runemark/domain";

export const xyzRegion = {
  region: {
    id: "xyz",
    name: "Region XYZ",
  },
  locations: [
    {
      id: "xyz-border-town",
      name: "Border Town",
      regionId: "xyz",
      facilities: ["bank"],
    },
  ],
  sites: [
    {
      id: "xyz-forest",
      name: "Test Forest",
      regionId: "xyz",
      activityIds: ["chop-birch"],
    },
  ],
  routes: [
    {
      id: "xyz-border-town-to-forest",
      fromId: "xyz-border-town",
      toId: "xyz-forest",
      durationMs: 5_000,
    },
  ],
} satisfies RegionalContent;
