import {
  ashenfieldsCoordinates,
  ashenfieldsGatewayCoordinates,
} from "./ashenfields.ts";
import {
  eldermoorCoordinates,
  eldermoorGatewayCoordinates,
} from "./eldermoor.ts";
import {
  frosthollowCoordinates,
  frosthollowGatewayCoordinates,
} from "./frosthollow.ts";
import { goldvaleCoordinates, goldvaleGatewayCoordinates } from "./goldvale";
import {
  ironridgeCoordinates,
  ironridgeGatewayCoordinates,
} from "./ironridge.ts";
import {
  westshoreCoordinates,
  westshoreGatewayCoordinates,
} from "./westshore.ts";

export type NodeCoordinates = readonly [number, number];

export type RegionLayout = Readonly<Record<string, NodeCoordinates>>;

const layouts: Readonly<Record<string, RegionLayout>> = {
  goldvale: goldvaleCoordinates,
  frosthollow: frosthollowCoordinates,
  ironridge: ironridgeCoordinates,
  westshore: westshoreCoordinates,
  eldermoor: eldermoorCoordinates,
  ashenfields: ashenfieldsCoordinates,
};

const gatewayLayouts: Readonly<Record<string, RegionLayout>> = {
  goldvale: goldvaleGatewayCoordinates,
  frosthollow: frosthollowGatewayCoordinates,
  ironridge: ironridgeGatewayCoordinates,
  westshore: westshoreGatewayCoordinates,
  eldermoor: eldermoorGatewayCoordinates,
  ashenfields: ashenfieldsGatewayCoordinates,
};

export function getRegionLayout(regionId: string): RegionLayout | undefined {
  return Object.hasOwn(layouts, regionId) ? layouts[regionId] : undefined;
}

export function getRegionGatewayLayout(regionId: string): RegionLayout {
  return gatewayLayouts[regionId] ?? {};
}
