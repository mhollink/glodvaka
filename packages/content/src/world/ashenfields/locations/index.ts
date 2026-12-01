import type { LocationDefinition } from "@glodvaka/domain";
import { brandheim } from "./brandheim";
import { muspelgard } from "./muspelgard";
import { oskadal } from "./oskadal";
import { redfen } from "./redfen";
import { reykdal } from "./reykdal";
import { svartholt } from "./svartholt";

export const locations = [
  redfen,
  reykdal,
  muspelgard,
  brandheim,
  oskadal,
  svartholt,
] satisfies LocationDefinition[];
