import type { LocationDefinition } from "@glodvaka/domain";
import { fiskeby } from "./fiskeby";
import { havngard } from "./havngard";
import { northport } from "./northport";
import { ravnvik } from "./ravnvik";
import { skjoldvik } from "./skjoldvik";
import { sundby } from "./sundby";

export const locations = [
  northport,
  fiskeby,
  havngard,
  ravnvik,
  skjoldvik,
  sundby,
] satisfies LocationDefinition[];
