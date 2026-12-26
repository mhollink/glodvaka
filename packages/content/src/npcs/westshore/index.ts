import type { NpcDefinition } from "@glodvaka/domain";
import { aegir } from "./aegir/npc";
import { alfhild } from "./alfhild/npc";
import { arnulf } from "./arnulf/npc";
import { bergit } from "./bergit/npc";
import { eskil } from "./eskil/npc";
import { fenja } from "./fenja/npc";
import { frode } from "./frode/npc";
import { helga } from "./helga/npc";
import { ingrid } from "./ingrid/npc";
import { jorunn } from "./jorunn/npc";
import { knut } from "./knut/npc";
import { magnus } from "./magnus/npc";
import { njord } from "./njord/npc";
import { roald } from "./roald/npc";
import { rolf } from "./rolf/npc";
import { runa } from "./runa/npc";
import { sigrun } from "./sigrun/npc";
import { siv } from "./siv/npc";
import { solveig } from "./solveig/npc";
import { viggo } from "./viggo/npc";

export const westshoreNpcs = [
  solveig,
  magnus,
  ingrid,
  bergit,
  roald,
  runa,
  njord,
  arnulf,
  alfhild,
  viggo,
  knut,
  helga,
  aegir,
  jorunn,
  fenja,
  eskil,
  rolf,
  siv,
  frode,
  sigrun,
] satisfies NpcDefinition[];
