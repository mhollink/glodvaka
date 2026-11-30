import type { RegionalContent } from "@glodvaka/domain";

export const eldermoorRegion = {
  region: {
    id: "eldermoor",
    name: "Eldermoor",
  },
  locations: [
    {
      id: "thornbridge",
      name: "Thornbridge",
      regionId: "eldermoor",
      facilities: ["bank"],
    },
  ],
  sites: [],
  routes: [],
} satisfies RegionalContent;
