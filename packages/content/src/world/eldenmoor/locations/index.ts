import type { LocationDefinition } from "@glodvaka/domain";
import { alvheim } from "./alvheim";
import { myrheim } from "./myrheim";
import { thornbridge } from "./thornbridge";
import { yggard } from "./yggard";

export const locations = [
  thornbridge,
  myrheim,
  yggard,
  alvheim,
] satisfies LocationDefinition[];
