import type { GameContent } from "@glodvaka/content";
import {
  type ActivityDefinition,
  experienceForLevel,
  type SkillDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { testContent } from "@/test/fixtures/test-content";
import {
  type ActivityCatalogEntry,
  createActivityCatalog,
  getActivitiesAtNode,
  getActivitiesForSkill,
  getActivitiesWithMaterials,
  getActivityRequiredLevel,
  getDefaultActivityNodeId,
  getVisibleActivities,
} from "./activity-catalog";

const mining = {
  id: "mining",
  name: "Mining",
  category: "gathering",
} satisfies SkillDefinition;

const smithing = {
  id: "smithing",
  name: "Smithing",
  category: "production",
} satisfies SkillDefinition;

const mineCopper = {
  id: "mine-copper",
  name: "Mine Copper",
  kind: "gathering",
  skillId: "mining",
  durationMs: 5_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "mining", level: 1 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "copper-ore", quantity: 1 }],
  },
} satisfies ActivityDefinition;

const mineIron = {
  ...mineCopper,
  id: "mine-iron",
  name: "Mine Iron",
  requirements: [{ skillId: "mining", level: 15 }],
} satisfies ActivityDefinition;

const smithCopper = {
  id: "smith-copper",
  name: "Smith Copper",
  kind: "production",
  skillId: "smithing",
  durationMs: 5_000,
  experiencePerAction: 10,
  requiredFacility: ["forge"],
  inputs: [{ itemId: "copper-ore", quantity: 1 }],
  outputs: [{ itemId: "copper-ingot", quantity: 1 }],
} satisfies ActivityDefinition;

const content: GameContent = {
  ...testContent,

  items: {
    ...testContent.items,
    "copper-ingot": {
      id: "copper-ingot",
      name: "Copper ingot",
      stackable: false,
      category: "ore",
    },
  },

  skills: {
    ...testContent.skills,
    mining,
    smithing,
  },

  activities: {
    "mine-iron": mineIron,
    "mine-copper": mineCopper,
    "smith-copper": smithCopper,
  },

  locations: {
    ...testContent.locations,
    "test-forge": {
      id: "test-forge",
      name: "Test forge",
      regionId: "test-region",
      facilities: ["forge"],
    },
  },

  regions: {
    ...testContent.regions,
    "other-region": {
      id: "other-region",
      name: "Other region",
    },
  },

  sites: {
    "test-mine": {
      id: "test-mine",
      name: "Test mine",
      regionId: "test-region",
      activityIds: ["mine-copper"],
    },
    "distant-mine": {
      id: "distant-mine",
      name: "Distant mine",
      regionId: "other-region",
      activityIds: ["mine-iron", "mine-copper"],
    },
  },
};

describe("Activity catalog", () => {
  const catalog = createActivityCatalog(content);

  describe("material filtering", () => {
    const entries = getActivitiesForSkill(catalog, smithing);
    const emptyBackpack = { capacity: 16, slots: [] };
    const emptyBank = { items: {} };

    it("hides production without sufficient materials", () => {
      expect(
        getActivitiesWithMaterials(entries, emptyBackpack, emptyBank),
      ).toEqual([]);
    });

    it("includes production with materials in the bank", () => {
      expect(
        getActivitiesWithMaterials(entries, emptyBackpack, {
          items: { "copper-ore": 1 },
        }),
      ).toEqual(entries);
    });

    it("combines backpack and bank quantities and groups repeated inputs", () => {
      const repeatedInputs = entries.map((entry) => ({
        ...entry,
        activity: {
          ...smithCopper,
          inputs: [
            { itemId: "copper-ore", quantity: 1 },
            { itemId: "copper-ore", quantity: 1 },
          ],
        },
      }));
      const backpack = {
        capacity: 16,
        slots: [{ itemId: "copper-ore", quantity: 1 }],
      };
      expect(
        getActivitiesWithMaterials(repeatedInputs, backpack, emptyBank),
      ).toEqual([]);
      expect(
        getActivitiesWithMaterials(repeatedInputs, backpack, {
          items: { "copper-ore": 1 },
        }),
      ).toEqual(repeatedInputs);
    });

    it("keeps non-production and active activities visible", () => {
      expect(
        getActivitiesWithMaterials(
          catalog,
          emptyBackpack,
          emptyBank,
          "smith-copper",
        ),
      ).toEqual(catalog);
      expect(
        getActivitiesWithMaterials(catalog, emptyBackpack, emptyBank),
      ).toEqual(
        catalog.filter(({ activity }) => activity.kind !== "production"),
      );
    });
  });

  it("finds gathering locations across regions", () => {
    const entry = catalog.find(({ activity }) => activity.id === "mine-copper");

    expect(entry?.nodes.map((node) => node.id)).toEqual([
      "distant-mine",
      "test-mine",
    ]);
  });

  it("finds production locations by facility", () => {
    const entry = catalog.find(
      ({ activity }) => activity.id === "smith-copper",
    );

    expect(entry?.nodes.map((node) => node.id)).toEqual(["test-forge"]);
  });

  it("finds activities exclusive to another region", () => {
    const entry = catalog.find(({ activity }) => activity.id === "mine-iron");
    expect(entry?.nodes.map((node) => node.id)).toEqual(["distant-mine"]);
  });

  it("hides locked gathering activities without modifying the catalog", () => {
    const entries = getActivitiesForSkill(catalog, mining);
    expect(
      getVisibleActivities(entries, { mining: 0 }).map(
        ({ activity }) => activity.id,
      ),
    ).toEqual(["mine-copper"]);
    expect(entries.map(({ activity }) => activity.id)).toEqual([
      "mine-copper",
      "mine-iron",
    ]);
  });

  it("reveals gathering activities at their required level", () => {
    const entries = getActivitiesForSkill(catalog, mining);
    expect(
      getVisibleActivities(entries, {
        mining: experienceForLevel(15),
      }).map(({ activity }) => activity.id),
    ).toEqual(["mine-copper", "mine-iron"]);
  });

  it("defaults to a reachable node instead of the first alphabetical node", () => {
    const entry = catalog.find(({ activity }) => activity.id === "mine-copper");
    if (!entry) throw new Error("Missing gathering activity");
    const routedContent: GameContent = {
      ...content,
      routes: {
        nearby: {
          id: "nearby",
          fromId: "test-town",
          toId: "test-mine",
          durationMs: 5_000,
        },
        distant: {
          id: "distant",
          fromId: "test-town",
          toId: "distant-mine",
          durationMs: 30_000,
        },
      },
    };
    expect(
      getDefaultActivityNodeId(routedContent, entry.nodes, "test-town"),
    ).toBe("test-mine");
  });

  it("filters and sorts activities by skill and required level", () => {
    const entries = getActivitiesForSkill(catalog, mining);

    expect(entries.map(({ activity }) => activity.id)).toEqual([
      "mine-copper",
      "mine-iron",
    ]);
  });

  it("defaults to level one without an explicit requirement", () => {
    expect(getActivityRequiredLevel(smithCopper, "smithing")).toBe(1);
  });

  it("uses the highest requirement for the same skill", () => {
    const activity: ActivityDefinition = {
      ...mineCopper,
      requirements: [
        { skillId: "mining", level: 5 },
        { skillId: "mining", level: 15 },
      ],
    };

    expect(getActivityRequiredLevel(activity, "mining")).toBe(15);
  });

  it("finds activities at the selected site", () => {
    const entries = getActivitiesAtNode(catalog, "test-mine");

    expect(entries.map(({ activity }) => activity.id)).toEqual(["mine-copper"]);
  });

  it("finds production activities at the required facility", () => {
    const entries = getActivitiesAtNode(catalog, "test-forge");

    expect(entries.map(({ activity }) => activity.id)).toEqual([
      "smith-copper",
    ]);
  });

  it("only includes the selected node in each entry", () => {
    const entries = getActivitiesAtNode(catalog, "test-mine");

    expect(entries).toHaveLength(1);

    expect(entries[0]?.nodes.map((node) => node.id)).toEqual(["test-mine"]);
  });

  it("returns no activities at an unknown node", () => {
    expect(getActivitiesAtNode(catalog, "unknown-node")).toEqual([]);
  });

  it("sorts combat activities by combat level and name", () => {
    const attack: SkillDefinition = {
      id: "attack",
      name: "Attack",
      category: "combat",
    };

    function combatEntry(id: string, name: string, combatLevel: number) {
      return {
        activity: {
          id,
          name,
          kind: "combat",
          monsterId: id,
        },
        nodes: [],
        combatLevel,
      } satisfies ActivityCatalogEntry;
    }

    const entries = [
      combatEntry("bear", "Bear", 27),
      combatEntry("wolf", "Wolf", 18),
      combatEntry("chicken", "Chicken", 3),
      combatEntry("boar", "Boar", 18),
    ];

    const result = getActivitiesForSkill(entries, attack);

    expect(result.map(({ activity }) => activity.id)).toEqual([
      "chicken",
      "boar",
      "wolf",
      "bear",
    ]);
  });
});
