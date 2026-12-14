import type { MerchantDefinition } from "@glodvaka/domain";
import { cookedBream } from "../items/cooked-bream";
import { cookedCod } from "../items/cooked-cod";
import { cookedEldorm } from "../items/cooked-eldorm";
import { cookedFlounder } from "../items/cooked-flounder";
import { cookedHalibut } from "../items/cooked-halibut";
import { cookedHerring } from "../items/cooked-herring";
import { cookedIskarr } from "../items/cooked-iskarr";
import { cookedPike } from "../items/cooked-pike";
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
import { bergit } from "../npcs/westshore/bergit/npc";

export const bergitMerchant = {
  id: "bergit-merchant",
  npcId: bergit.id,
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
  ],
  sells: [rawPike.id, rawBream.id, rawHerring.id, rawCod.id, cookedHerring.id],
} satisfies MerchantDefinition;
