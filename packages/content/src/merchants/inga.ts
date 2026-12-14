import type { MerchantDefinition } from "@glodvaka/domain";
import { ashcapHunterStew } from "../items/ashcap-hunter-stew";
import { beefStew } from "../items/beef-stew";
import { bilberries } from "../items/bilberries";
import { bilberryBread } from "../items/bilberry-bread";
import { blackbriarPie } from "../items/blackbriar-pie";
import { bread } from "../items/bread";
import { chanterelleSoup } from "../items/chanterelle-soup";
import { chickenFlatbread } from "../items/chicken-flatbread";
import { cloudberryPie } from "../items/cloudberry-pie";
import { coastalFishSoup } from "../items/coastal-fish-soup";
import { codChowder } from "../items/cod-chowder";
import { cookedBearMeat } from "../items/cooked-bear-meat";
import { cookedBeef } from "../items/cooked-beef";
import { cookedBream } from "../items/cooked-bream";
import { cookedChicken } from "../items/cooked-chicken";
import { cookedCod } from "../items/cooked-cod";
import { cookedElderberries } from "../items/cooked-elderberries";
import { cookedEldorm } from "../items/cooked-eldorm";
import { cookedFlounder } from "../items/cooked-flounder";
import { cookedHalibut } from "../items/cooked-halibut";
import { cookedHerring } from "../items/cooked-herring";
import { cookedIskarr } from "../items/cooked-iskarr";
import { cookedPike } from "../items/cooked-pike";
import { cookedPork } from "../items/cooked-pork";
import { cookedSalmon } from "../items/cooked-salmon";
import { cookedTrout } from "../items/cooked-trout";
import { dulseFishBroth } from "../items/dulse-fish-broth";
import { elderberries } from "../items/elderberries";
import { eldormGrandFeast } from "../items/eldorm-grand-feast";
import { flour } from "../items/flour";
import { halibutFeast } from "../items/halibut-feast";
import { huldrasFeast } from "../items/huldras-feast";
import { hunterStew } from "../items/hunter-stew";
import { iskarrFeast } from "../items/iskarr-feast";
import { mooncapStew } from "../items/mooncap-stew";
import { porkAndMorelStew } from "../items/pork-and-morel-stew";
import { rawBearMeat } from "../items/raw-bear-meat";
import { rawBeef } from "../items/raw-beef";
import { rawChicken } from "../items/raw-chicken";
import { rawPork } from "../items/raw-pork";
import { salmonAndKelp } from "../items/salmon-and-kelp";
import { wheat } from "../items/wheat";
import { inga } from "../npcs/goldvale/inga/npc";

export const ingaMerchant = {
  id: "inga-merchant",
  npcId: inga.id,
  buys: [
    ashcapHunterStew.id,
    beefStew.id,
    bilberryBread.id,
    blackbriarPie.id,
    chanterelleSoup.id,
    chickenFlatbread.id,
    cloudberryPie.id,
    coastalFishSoup.id,
    codChowder.id,
    cookedCod.id,
    cookedEldorm.id,
    cookedFlounder.id,
    cookedHalibut.id,
    cookedIskarr.id,
    cookedSalmon.id,
    cookedTrout.id,
    dulseFishBroth.id,
    eldormGrandFeast.id,
    halibutFeast.id,
    huldrasFeast.id,
    hunterStew.id,
    iskarrFeast.id,
    mooncapStew.id,
    porkAndMorelStew.id,
    salmonAndKelp.id,
    bread.id,
    cookedBearMeat.id,
    cookedBeef.id,
    cookedBream.id,
    cookedChicken.id,
    cookedElderberries.id,
    cookedHerring.id,
    cookedPike.id,
    cookedPork.id,
    flour.id,
    wheat.id,
    rawChicken.id,
    rawBeef.id,
    rawPork.id,
    rawBearMeat.id,
    elderberries.id,
    bilberries.id,
  ],
  sells: [bread.id, cookedElderberries.id, cookedChicken.id, cookedBeef.id],
} satisfies MerchantDefinition;
