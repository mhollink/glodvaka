import type { NpcDefinition } from "@glodvaka/domain";
import { borghild } from "./borghild/npc";
import { bragi } from "./bragi/npc";
import { dagna } from "./dagna/npc";
import { eilif } from "./eilif/npc";
import { geir } from "./geir/npc";
import { gunnar } from "./gunnar/npc";
import { hakon } from "./hakon/npc";
import { hedda } from "./hedda/npc";
import { ketil } from "./ketil/npc";
import { knar } from "./knar/npc";
import { njal } from "./njal/npc";
import { ragna } from "./ragna/npc";
import { rurik } from "./rurik/npc";
import { sten } from "./sten/npc";
import { styr } from "./styr/npc";
import { svala } from "./svala/npc";

export const ironridgeNpcs = [
  sten,
  rurik,
  hedda,
  knar,
  dagna,
  borghild,
  geir,
  gunnar,
  ragna,
  hakon,
  bragi,
  eilif,
  styr,
  svala,
  njal,
  ketil,
] satisfies NpcDefinition[];
