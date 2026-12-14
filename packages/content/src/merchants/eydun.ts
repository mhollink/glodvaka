import type { MerchantDefinition } from "@glodvaka/domain";
import { ashcap } from "../items/ashcap";
import { ashcapHunterStew } from "../items/ashcap-hunter-stew";
import { bread } from "../items/bread";
import { coal } from "../items/coal";
import { cookedBearMeat } from "../items/cooked-bear-meat";
import { cookedEldorm } from "../items/cooked-eldorm";
import { cookedPork } from "../items/cooked-pork";
import { eldormGrandFeast } from "../items/eldorm-grand-feast";
import { emberbloom } from "../items/emberbloom";
import { embersteelOre } from "../items/embersteel-ore";
import { rawEldorm } from "../items/raw-eldorm";
import { eydun } from "../npcs/ashenfields/eydun/npc";

export const eydunMerchant = {
  id: "eydun-merchant",
  npcId: eydun.id,
  buys: [
    rawEldorm.id,
    cookedEldorm.id,
    eldormGrandFeast.id,
    ashcap.id,
    ashcapHunterStew.id,
    emberbloom.id,
    embersteelOre.id,
    coal.id,
    bread.id,
    cookedPork.id,
    cookedBearMeat.id,
  ],
  sells: [bread.id, cookedPork.id, cookedBearMeat.id, coal.id],
} satisfies MerchantDefinition;
