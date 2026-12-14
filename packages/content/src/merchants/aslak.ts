import type { MerchantDefinition } from "@glodvaka/domain";
import { bilberries } from "../items/bilberries";
import { elderberries } from "../items/elderberries";
import { flour } from "../items/flour";
import { wheat } from "../items/wheat";
import { aslak } from "../npcs/goldvale/aslak/npc";

export const aslakMerchant = {
  id: "aslak-merchant",
  npcId: aslak.id,
  buys: [wheat.id, flour.id, elderberries.id, bilberries.id],
  sells: [wheat.id, flour.id],
} satisfies MerchantDefinition;
