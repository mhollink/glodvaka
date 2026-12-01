import type { LocationDefinition } from "@glodvaka/domain";
import { hrafnfell } from "./hrafnfell";
import { skarnfell } from "./skarnfell";
import { skeldvik } from "./skeldvik";
import { stormvale } from "./stormvale";
import { vintergard } from "./vintergard";

export const locations = [
  stormvale,
  vintergard,
  hrafnfell,
  skarnfell,
  skeldvik,
] satisfies LocationDefinition[];
