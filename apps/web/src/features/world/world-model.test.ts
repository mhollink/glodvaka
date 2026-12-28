import type { GameContent } from "@glodvaka/content";
import type { TravelRouteDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { testContent } from "@/test/fixtures/test-content";
import type { RegionLayout } from "./layouts";
import {
  createRegionGateways,
  createRegionGraph,
  getNodeConnections,
  getRegionalNodes,
  worldPath,
} from "./world-model";

const route: TravelRouteDefinition = {
  id: "town-to-mine",
  fromId: "test-town",
  toId: "test-mine",
  durationMs: 5_000,
};

const content: GameContent = {
  ...testContent,

  activities: {
    "mine-copper": {
      id: "mine-copper",
      name: "Mine Copper",
      kind: "gathering",
      skillId: "mining",
      durationMs: 5_000,
      experiencePerAction: 5,
      rewards: {
        kind: "fixed",
        drops: [{ itemId: "copper-ore", quantity: 1 }],
      },
    },
  },

  sites: {
    "test-mine": {
      id: "test-mine",
      name: "Test mine",
      regionId: "test-region",
      activityIds: ["mine-copper"],
    },
  },

  routes: {
    [route.id]: route,
  },
};

const layout: RegionLayout = {
  "test-town": [20, 40],
  "test-mine": [80, 60],
};

describe("Regional world nodes", () => {
  it("finds nodes in the selected region", () => {
    const nodes = getRegionalNodes(content, "test-region");

    expect(nodes.map((node) => node.id)).toEqual(["test-mine", "test-town"]);
  });

  it("classifies settlements correctly", () => {
    const nodes = getRegionalNodes(content, "test-region");

    expect(nodes.find((node) => node.id === "test-town")?.kind).toBe(
      "settlement",
    );
  });

  it("classifies gathering sites from their activities", () => {
    const nodes = getRegionalNodes(content, "test-region");

    expect(nodes.find((node) => node.id === "test-mine")?.kind).toBe(
      "gathering",
    );
  });

  it("excludes nodes from other regions", () => {
    expect(getRegionalNodes(content, "unknown-region")).toEqual([]);
  });
});

describe("Region graph", () => {
  const nodes = getRegionalNodes(content, "test-region");

  it("assigns presentation coordinates to nodes", () => {
    const graph = createRegionGraph(nodes, [route], layout);

    expect(graph?.nodes).toContainEqual(
      expect.objectContaining({
        id: "test-town",
        x: 20,
        y: 40,
      }),
    );
  });

  it("resolves route endpoints", () => {
    const graph = createRegionGraph(nodes, [route], layout);

    expect(graph?.routes).toEqual([
      {
        route,
        from: expect.objectContaining({
          id: "test-town",
        }),
        to: expect.objectContaining({
          id: "test-mine",
        }),
      },
    ]);
  });

  it("excludes routes outside the regional graph", () => {
    const externalRoute: TravelRouteDefinition = {
      id: "town-to-other-region",
      fromId: "test-town",
      toId: "other-town",
      durationMs: 10_000,
    };

    const graph = createRegionGraph(nodes, [route, externalRoute], layout);

    expect(graph?.routes).toHaveLength(1);
  });

  it("returns no graph when a layout is unavailable", () => {
    expect(createRegionGraph(nodes, [route], undefined)).toBeNull();
  });

  it("returns no graph when a node has no coordinates", () => {
    expect(
      createRegionGraph(nodes, [route], {
        "test-town": [20, 40],
      }),
    ).toBeNull();
  });
});

describe("Node connections.ts", () => {
  it("finds outgoing connections.ts", () => {
    const connections = getNodeConnections(content, "test-town");

    expect(connections).toEqual([
      {
        route,
        destination: expect.objectContaining({
          id: "test-mine",
        }),
      },
    ]);
  });

  it("finds incoming connections.ts", () => {
    const connections = getNodeConnections(content, "test-mine");

    expect(connections).toEqual([
      {
        route,
        destination: expect.objectContaining({
          id: "test-town",
        }),
      },
    ]);
  });

  it("returns no connections.ts for an unknown node", () => {
    expect(getNodeConnections(content, "unknown-node")).toEqual([]);
  });

  it("sorts local settlements and sites before external destinations", () => {
    const extendedContent: GameContent = {
      ...content,

      regions: {
        ...content.regions,
        external: {
          id: "external",
          name: "External Region",
        },
      },

      locations: {
        ...content.locations,
        "local-village": {
          id: "local-village",
          name: "Z Village",
          regionId: "test-region",
        },
        "external-town": {
          id: "external-town",
          name: "B Town",
          regionId: "external",
        },
      },

      sites: {
        ...content.sites,
        "external-site": {
          id: "external-site",
          name: "A Forest",
          regionId: "external",
          activityIds: [],
        },
      },

      routes: {
        ...content.routes,
        village: {
          id: "village",
          fromId: "test-town",
          toId: "local-village",
          durationMs: 5_000,
        },
        bridge: {
          id: "bridge",
          fromId: "external-town",
          toId: "test-town",
          durationMs: 30_000,
        },
        forest: {
          id: "forest",
          fromId: "test-town",
          toId: "external-site",
          durationMs: 40_000,
        },
      },
    };

    const connections = getNodeConnections(extendedContent, "test-town");

    expect(connections.map(({ destination }) => destination.id)).toEqual([
      "local-village",
      "test-mine",
      "external-town",
      "external-site",
    ]);
  });
});

describe("Regional gateways", () => {
  const bridge: TravelRouteDefinition = {
    id: "bridge",
    fromId: "test-town",
    toId: "external-town",
    durationMs: 30_000,
  };

  const extendedContent: GameContent = {
    ...content,

    regions: {
      ...content.regions,
      external: {
        id: "external",
        name: "External Region",
      },
    },

    locations: {
      ...content.locations,
      "external-town": {
        id: "external-town",
        name: "External Town",
        regionId: "external",
      },
    },

    routes: {
      ...content.routes,
      bridge,
    },
  };

  const graph = createRegionGraph(
    getRegionalNodes(extendedContent, "test-region"),
    Object.values(extendedContent.routes),
    layout,
  );

  it("creates a gateway for a regional connection", () => {
    const gateways = createRegionGateways(extendedContent, graph, {
      bridge: [90, 50],
    });

    expect(gateways).toEqual([
      {
        route: bridge,
        from: expect.objectContaining({
          id: "test-town",
        }),
        destination: expect.objectContaining({
          id: "external-town",
        }),
        regionName: "External Region",
        x: 90,
        y: 50,
      },
    ]);
  });

  it("creates a gateway in the reverse direction", () => {
    const externalGraph = createRegionGraph(
      getRegionalNodes(extendedContent, "external"),
      Object.values(extendedContent.routes),
      { "external-town": [50, 50] },
    );

    const gateways = createRegionGateways(extendedContent, externalGraph, {
      bridge: [10, 50],
    });

    expect(gateways).toEqual([
      expect.objectContaining({
        route: bridge,
        from: expect.objectContaining({
          id: "external-town",
        }),
        destination: expect.objectContaining({
          id: "test-town",
        }),
      }),
    ]);
  });

  it("does not create gateways for internal routes", () => {
    expect(
      createRegionGateways(extendedContent, graph, { [route.id]: [90, 50] }),
    ).toEqual([]);
  });

  it("ignores gateways without presentation coordinates", () => {
    expect(createRegionGateways(extendedContent, graph, {})).toEqual([]);
  });

  it("returns no gateways when the graph is unavailable", () => {
    expect(
      createRegionGateways(extendedContent, null, { bridge: [90, 50] }),
    ).toEqual([]);
  });
});

describe("World navigation paths", () => {
  it("opens the selected region and NPC location", () => {
    expect(worldPath("goldvale", "eldenvik")).toBe(
      "/world/goldvale?node=eldenvik",
    );
  });

  it("supports region-only links and encodes IDs", () => {
    expect(worldPath("goldvale")).toBe("/world/goldvale");
    expect(worldPath("region/id", "node & id")).toBe(
      "/world/region%2Fid?node=node%20%26%20id",
    );
  });
});
