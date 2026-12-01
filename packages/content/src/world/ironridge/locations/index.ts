import type { LocationDefinition } from "@glodvaka/domain";
import { grjotvik } from "./grjotvik";
import { sindergard } from "./sindergard";
import { stonehelm } from "./stonehelm";

export const locations = [
  stonehelm,
  grjotvik,
  sindergard,
] satisfies LocationDefinition[];
