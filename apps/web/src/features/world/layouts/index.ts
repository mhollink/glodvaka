import { goldvaleCoordinates } from "./goldvale";

export type NodeCoordinates = readonly [number, number];

export type RegionLayout = Readonly<Record<string, NodeCoordinates>>;

const layouts: Readonly<Record<string, RegionLayout>> = {
  goldvale: goldvaleCoordinates,
};

export function getRegionLayout(regionId: string): RegionLayout | undefined {
  return Object.hasOwn(layouts, regionId) ? layouts[regionId] : undefined;
}
