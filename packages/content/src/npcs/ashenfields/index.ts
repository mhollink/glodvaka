import type { NpcDefinition } from "@glodvaka/domain";
import { arnstein } from "./arnstein/npc";
import { bergthor } from "./bergthor/npc";
import { brandr } from "./brandr/npc";
import { eydun } from "./eydun/npc";
import { gerd } from "./gerd/npc";
import { grim } from "./grim/npc";
import { hervor } from "./hervor/npc";
import { hrodmar } from "./hrodmar/npc";
import { hrolf } from "./hrolf/npc";
import { ivar } from "./ivar/npc";
import { rannveig } from "./rannveig/npc";
import { signe } from "./signe/npc";
import { signy } from "./signy/npc";
import { sunniva } from "./sunniva/npc";
import { svanhild } from "./svanhild/npc";
import { tyrvald } from "./tyrvald/npc";
import { vebjorn } from "./vebjorn/npc";
import { vigdis } from "./vigdis/npc";

export const ashenfieldsNpcs = [
  svanhild,
  vebjorn,
  eydun,
  signy,
  hervor,
  ivar,
  rannveig,
  hrodmar,
  brandr,
  signe,
  arnstein,
  gerd,
  vigdis,
  hrolf,
  bergthor,
  grim,
  sunniva,
  tyrvald,
] satisfies NpcDefinition[];
