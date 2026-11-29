import { goldvaleCoordinates, goldvaleGatewayCoordinates } from "./goldvale";

export type NodeCoordinates = readonly [number, number];

export type RegionLayout = Readonly<Record<string, NodeCoordinates>>;

const layouts: Readonly<Record<string, RegionLayout>> = {
  goldvale: goldvaleCoordinates,
};

const gatewayLayouts: Readonly<Record<string, RegionLayout>> = {
  goldvale: goldvaleGatewayCoordinates,
};

export function getRegionLayout(regionId: string): RegionLayout | undefined {
  return Object.hasOwn(layouts, regionId) ? layouts[regionId] : undefined;
}

export function getRegionGatewayLayout(regionId: string): RegionLayout {
  return gatewayLayouts[regionId] ?? {};
}
