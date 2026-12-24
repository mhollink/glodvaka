import type { MerchantDefinition } from "@glodvaka/domain";
import { arrowShaft } from "../items/arrow-shaft";
import { bones } from "../items/bones";
import { brassArrow } from "../items/brass-arrow";
import { bread } from "../items/bread";
import { clothScraps } from "../items/cloth-scraps";
import { cookedBeef } from "../items/cooked-beef";
import { cookedChicken } from "../items/cooked-chicken";
import { feather } from "../items/feather";
import { flour } from "../items/flour";
import { haldor } from "../npcs/goldvale/haldor/npc";
import { haldorBackpackUpgrades } from "./backpack-upgrades";

export const haldorMerchant = {
  id: "haldor-merchant",
  npcId: haldor.id,
  buys: [
    bread.id,
    flour.id,
    cookedChicken.id,
    cookedBeef.id,
    bones.id,
    feather.id,
    clothScraps.id,
    brassArrow.id,
    arrowShaft.id,
    feather.id,
  ],
  sells: [bread.id, flour.id, cookedChicken.id],
  backpackUpgrades: haldorBackpackUpgrades,
} satisfies MerchantDefinition;
