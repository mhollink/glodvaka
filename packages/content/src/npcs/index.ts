import type { NpcDefinition } from "@glodvaka/domain";
import { astrid } from "./goldvale/astrid/npc";
import { eirik } from "./goldvale/eirik/npc";
import { sigrid } from "./goldvale/sigrid/npc";
import { torsten } from "./goldvale/torsten/npc";
import { vidar } from "./goldvale/vidar/npc";

export const npcs = [
  astrid,
  torsten,
  sigrid,
  eirik,
  vidar,
] satisfies NpcDefinition[];
