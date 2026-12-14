import type { GameContent } from "@glodvaka/content";

export const testContent: GameContent = {
  version: "test-content",
  respawnLocationId: "test-town",

  items: {
    "copper-ore": {
      id: "copper-ore",
      name: "Copper ore",
      stackable: false,
      category: "ore",
    },
  },

  activities: {},
  monsters: {},
  lootTables: {},
  routes: {},
  sites: {},

  regions: {
    "test-region": {
      id: "test-region",
      name: "Test region",
    },
  },

  locations: {
    "test-town": {
      id: "test-town",
      name: "Test town",
      regionId: "test-region",
      facilities: ["bank"],
    },
  },

  skills: {
    constitution: {
      id: "constitution",
      name: "Constitution",
      category: "combat",
      initialLevel: 10,
    },

    mining: {
      id: "mining",
      name: "Mining",
      category: "gathering",
    },
  },

  npcs: {},
  merchants: {},
  quests: {},
};
