import { gameContent } from "@glodvaka/content";
import { describe, expect, it } from "vitest";
import {
  createRegionGateways,
  createRegionGraph,
  getRegionalNodes,
} from "../world-model";
import { getRegionGatewayLayout, getRegionLayout } from "./index";

const regions = Object.values(gameContent.regions);
const routes = Object.values(gameContent.routes);

describe.each(regions)("$name layout", ({ id: regionId }) => {
  const nodes = getRegionalNodes(gameContent, regionId);
  const nodeIds = new Set(nodes.map((node) => node.id));
  const localRoutes = routes.filter(
    ({ fromId, toId }) => nodeIds.has(fromId) && nodeIds.has(toId),
  );
  const externalRoutes = routes.filter(
    ({ fromId, toId }) => nodeIds.has(fromId) !== nodeIds.has(toId),
  );
  const layout = getRegionLayout(regionId);
  const gatewayLayout = getRegionGatewayLayout(regionId);

  it("defines exactly the regional node coordinates", () => {
    expect(layout).toBeDefined();
    expect(Object.keys(layout ?? {}).sort()).toEqual([...nodeIds].sort());
  });

  it("defines a gateway for every inter-region route", () => {
    expect(Object.keys(gatewayLayout).sort()).toEqual(
      externalRoutes.map(({ id }) => id).sort(),
    );
  });

  it("has valid and unique node and gateway coordinates", () => {
    const positions = new Set<string>();
    const entries = [
      ...Object.entries(layout ?? {}),
      ...Object.entries(gatewayLayout),
    ];

    for (const [id, [x, y]] of entries) {
      expect(Number.isFinite(x), id).toBe(true);
      expect(Number.isFinite(y), id).toBe(true);
      expect(x, id).toBeGreaterThanOrEqual(0);
      expect(x, id).toBeLessThanOrEqual(100);
      expect(y, id).toBeGreaterThanOrEqual(0);
      expect(y, id).toBeLessThanOrEqual(100);

      const position = `${x}:${y}`;
      expect(positions.has(position), `${id}: duplicate position`).toBe(false);
      positions.add(position);
    }
  });

  it("renders all regional nodes, routes and gateways in the graph model", () => {
    const graph = createRegionGraph(nodes, routes, layout);
    expect(graph).not.toBeNull();
    expect(graph?.nodes.map(({ id }) => id).sort()).toEqual(
      [...nodeIds].sort(),
    );
    expect(graph?.routes.map(({ route }) => route.id).sort()).toEqual(
      localRoutes.map(({ id }) => id).sort(),
    );

    const gateways = createRegionGateways(gameContent, graph, gatewayLayout);
    expect(gateways.map(({ route }) => route.id).sort()).toEqual(
      externalRoutes.map(({ id }) => id).sort(),
    );

    for (const gateway of gateways) {
      const { route, from, destination } = gateway;
      expect(nodeIds.has(from.id)).toBe(true);
      expect(destination.regionId).not.toBe(regionId);
      expect(destination.id).toBe(
        route.fromId === from.id ? route.toId : route.fromId,
      );
    }
  });
});
