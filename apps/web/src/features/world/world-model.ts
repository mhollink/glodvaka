import type { GameContent } from "@glodvaka/content";
import type {
  TravelRouteDefinition,
  WorldNodeDefinition,
} from "@glodvaka/domain";
import type { RegionLayout } from "./layouts";

export type WorldNodeKind =
  | "settlement"
  | "gathering"
  | "combat"
  | "mixed"
  | "site";

export interface RegionalNode extends WorldNodeDefinition {
  readonly kind: WorldNodeKind;
}

export interface GraphNode extends RegionalNode {
  readonly x: number;
  readonly y: number;
}

export interface GraphRoute {
  readonly route: TravelRouteDefinition;
  readonly from: GraphNode;
  readonly to: GraphNode;
}

export interface RegionGateway {
  readonly route: TravelRouteDefinition;
  readonly from: GraphNode;
  readonly destination: WorldNodeDefinition;
  readonly regionName: string;
  readonly x: number;
  readonly y: number;
}

export interface RegionGraph {
  readonly nodes: readonly GraphNode[];
  readonly routes: readonly GraphRoute[];
}

export interface NodeConnection {
  readonly route: TravelRouteDefinition;
  readonly destination: RegionalNode;
}

export function worldPath(regionId: string, nodeId?: string): string {
  const path = `/world/${encodeURIComponent(regionId)}`;

  return nodeId ? `${path}?node=${encodeURIComponent(nodeId)}` : path;
}

export function getWorldNode(
  content: GameContent,
  nodeId: string,
): WorldNodeDefinition | undefined {
  return content.locations[nodeId] ?? content.sites[nodeId];
}

function getNodeKind(content: GameContent, nodeId: string): WorldNodeKind {
  if (content.locations[nodeId]) {
    return "settlement";
  }

  const site = content.sites[nodeId];

  if (!site) return "site";

  const kinds = new Set(
    site.activityIds.flatMap((activityId) => {
      const activity = content.activities[activityId];

      return activity ? [activity.kind] : [];
    }),
  );

  if (kinds.size > 1) return "mixed";
  if (kinds.has("combat")) return "combat";
  if (kinds.has("gathering")) return "gathering";

  return "site";
}

export function getRegionalNodes(
  content: GameContent,
  regionId: string,
): readonly RegionalNode[] {
  return [...Object.values(content.locations), ...Object.values(content.sites)]
    .filter((node) => node.regionId === regionId)
    .map((node) => ({
      ...node,
      kind: getNodeKind(content, node.id),
    }))
    .sort((first, second) => first.name.localeCompare(second.name));
}

export function createRegionGraph(
  nodes: readonly RegionalNode[],
  routes: readonly TravelRouteDefinition[],
  layout: RegionLayout | undefined,
): RegionGraph | null {
  if (!layout || nodes.length === 0) return null;

  const graphNodes: GraphNode[] = [];

  for (const node of nodes) {
    const coordinates = layout[node.id];

    if (!coordinates) return null;

    graphNodes.push({
      ...node,
      x: coordinates[0],
      y: coordinates[1],
    });
  }

  const nodesById = new Map(graphNodes.map((node) => [node.id, node]));

  const graphRoutes = routes.flatMap((route) => {
    const from = nodesById.get(route.fromId);
    const to = nodesById.get(route.toId);

    return from && to ? [{ route, from, to }] : [];
  });

  return {
    nodes: graphNodes,
    routes: graphRoutes,
  };
}

export function getNodeConnections(
  content: GameContent,
  nodeId: string,
): readonly NodeConnection[] {
  const source = getWorldNode(content, nodeId);

  if (!source) return [];

  return Object.values(content.routes)
    .flatMap((route) => {
      const destinationId =
        route.fromId === nodeId
          ? route.toId
          : route.toId === nodeId
            ? route.fromId
            : undefined;

      if (!destinationId) return [];

      const destination = getWorldNode(content, destinationId);

      return destination
        ? [
            {
              route,
              destination: {
                ...destination,
                kind: getNodeKind(content, destination.id),
              },
            },
          ]
        : [];
    })
    .sort(
      (first, second) =>
        connectionSortOrder(first, source.regionId) -
          connectionSortOrder(second, source.regionId) ||
        first.destination.name.localeCompare(second.destination.name),
    );
}

function connectionSortOrder(
  connection: NodeConnection,
  regionId: string,
): number {
  const { destination } = connection;

  const regionOrder = destination.regionId === regionId ? 0 : 2;
  const nodeOrder = destination.kind === "settlement" ? 0 : 1;

  return regionOrder + nodeOrder;
}

export function createRegionGateways(
  content: GameContent,
  graph: RegionGraph | null,
  layout: RegionLayout,
): readonly RegionGateway[] {
  if (!graph) return [];

  const nodesById = new Map(graph.nodes.map((node) => [node.id, node]));

  return Object.values(content.routes).flatMap((route) => {
    const from = nodesById.get(route.fromId);
    const to = nodesById.get(route.toId);

    // Exactly one endpoint must belong to this graph.
    if (Boolean(from) === Boolean(to)) return [];

    const localNode = from ?? to;

    if (!localNode) return [];

    const destinationId = from ? route.toId : route.fromId;
    const destination = getWorldNode(content, destinationId);
    const coordinates = layout[route.id];

    if (
      !destination ||
      destination.regionId === localNode.regionId ||
      !coordinates
    ) {
      return [];
    }

    return [
      {
        route,
        from: localNode,
        destination,
        regionName:
          content.regions[destination.regionId]?.name ?? destination.regionId,
        x: coordinates[0],
        y: coordinates[1],
      },
    ];
  });
}
