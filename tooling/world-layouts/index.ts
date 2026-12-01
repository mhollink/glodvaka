import { ashenfieldsPositions } from "./ashenfields";
import { eldermoorPositions } from "./eldermoor";
import { frosthollowPositions } from "./frosthollow";
import { goldvalePositions } from "./goldvale";
import { ironridgePositions } from "./ironridge";
import { westshorePositions } from "./westshore";

type Position = readonly [number, number];

export const worldPositions: Readonly<Record<string, Position>> = {
  ...ashenfieldsPositions,
  ...eldermoorPositions,
  ...frosthollowPositions,
  ...goldvalePositions,
  ...ironridgePositions,
  ...westshorePositions,
};
