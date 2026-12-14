import type { NpcDefinition } from "@glodvaka/domain";
import { alva } from "./alva/npc";
import { arvid } from "./arvid/npc";
import { asta } from "./asta/npc";
import { eldrin } from "./eldrin/npc";
import { eydis } from "./eydis/npc";
import { hildur } from "./hildur/npc";
import { hrafna } from "./hrafna/npc";
import { idun } from "./idun/npc";
import { linn } from "./linn/npc";
import { liv } from "./liv/npc";
import { mimir } from "./mimir/npc";
import { nanna } from "./nanna/npc";
import { skaldor } from "./skaldor/npc";
import { soren } from "./soren/npc";
import { yrsa } from "./yrsa/npc";

export const eldermoorNpcs = [
  liv,
  yrsa,
  hildur,
  arvid,
  eydis,
  idun,
  skaldor,
  alva,
  eldrin,
  nanna,
  mimir,
  soren,
  linn,
  hrafna,
  asta,
] satisfies NpcDefinition[];
