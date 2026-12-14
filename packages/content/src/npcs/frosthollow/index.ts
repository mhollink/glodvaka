import type { NpcDefinition } from "@glodvaka/domain";
import { arne } from "./arne/npc";
import { bera } from "./bera/npc";
import { einar } from "./einar/npc";
import { freydis } from "./freydis/npc";
import { gudrun } from "./gudrun/npc";
import { halgrim } from "./halgrim/npc";
import { hilda } from "./hilda/npc";
import { kolbein } from "./kolbein/npc";
import { orm } from "./orm/npc";
import { sigurd } from "./sigurd/npc";
import { sven } from "./sven/npc";
import { thora } from "./thora/npc";
import { unn } from "./unn/npc";
import { vagn } from "./vagn/npc";
import { ylva } from "./ylva/npc";

export const frosthollowNpcs = [
  freydis,
  einar,
  hilda,
  halgrim,
  ylva,
  bera,
  orm,
  thora,
  sigurd,
  gudrun,
  kolbein,
  arne,
  vagn,
  sven,
  unn,
] satisfies NpcDefinition[];
