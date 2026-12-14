import type { MerchantDefinition } from "@glodvaka/domain";
import { bread } from "../items/bread";
import { cloudberries } from "../items/cloudberries";
import { cloudberryPie } from "../items/cloudberry-pie";
import { cookedBeef } from "../items/cooked-beef";
import { cookedBream } from "../items/cooked-bream";
import { cookedChicken } from "../items/cooked-chicken";
import { cookedCod } from "../items/cooked-cod";
import { cookedEldorm } from "../items/cooked-eldorm";
import { cookedFlounder } from "../items/cooked-flounder";
import { cookedHalibut } from "../items/cooked-halibut";
import { cookedHerring } from "../items/cooked-herring";
import { cookedIskarr } from "../items/cooked-iskarr";
import { cookedPike } from "../items/cooked-pike";
import { cookedPork } from "../items/cooked-pork";
import { cookedSalmon } from "../items/cooked-salmon";
import { cookedTrout } from "../items/cooked-trout";
import { rawBream } from "../items/raw-bream";
import { rawCod } from "../items/raw-cod";
import { rawEldorm } from "../items/raw-eldorm";
import { rawFlounder } from "../items/raw-flounder";
import { rawHalibut } from "../items/raw-halibut";
import { rawHerring } from "../items/raw-herring";
import { rawIskarr } from "../items/raw-iskarr";
import { rawPike } from "../items/raw-pike";
import { rawSalmon } from "../items/raw-salmon";
import { rawTrout } from "../items/raw-trout";
import { kolbein } from "../npcs/frosthollow/kolbein/npc";

export const kolbeinMerchant = {
  id: "kolbein-merchant",
  npcId: kolbein.id,
  buys: [
    cookedCod.id,
    cookedEldorm.id,
    cookedFlounder.id,
    cookedHalibut.id,
    cookedIskarr.id,
    cookedSalmon.id,
    cookedTrout.id,
    cookedBream.id,
    cookedHerring.id,
    cookedPike.id,
    rawBream.id,
    rawCod.id,
    rawEldorm.id,
    rawFlounder.id,
    rawHalibut.id,
    rawHerring.id,
    rawIskarr.id,
    rawPike.id,
    rawSalmon.id,
    rawTrout.id,
    bread.id,
    cookedChicken.id,
    cookedBeef.id,
    cookedPork.id,
    cloudberries.id,
    cloudberryPie.id,
  ],
  sells: [bread.id, rawHerring.id, cookedHerring.id, cookedPork.id],
} satisfies MerchantDefinition;
