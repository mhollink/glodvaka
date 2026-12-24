import type { MerchantDefinition } from "@glodvaka/domain";
import { arrowShaft } from "../items/arrow-shaft";
import { birchLog } from "../items/birch-log";
import { birchShield } from "../items/birch-shield";
import { bones } from "../items/bones";
import { brassArrow } from "../items/brass-arrow";
import { brassIngot } from "../items/brass-ingot";
import { brassSword } from "../items/brass-sword";
import { bread } from "../items/bread";
import { clothScraps } from "../items/cloth-scraps";
import { cookedChicken } from "../items/cooked-chicken";
import { copperOre } from "../items/copper-ore";
import { feather } from "../items/feather";
import { flour } from "../items/flour";
import { ironArrow } from "../items/iron-arrow";
import { leatherBoots } from "../items/leather-boots";
import { oakLog } from "../items/oak-log";
import { rawChicken } from "../items/raw-chicken";
import { steelArrow } from "../items/steel-arrow";
import { wheat } from "../items/wheat";
import { zincOre } from "../items/zinc-ore";
import { alfhild } from "../npcs/westshore/alfhild/npc";

export const alfhildMerchant = {
  id: "alfhild-merchant",
  npcId: alfhild.id,
  buys: [
    bones.id,
    feather.id,
    clothScraps.id,
    brassArrow.id,
    ironArrow.id,
    steelArrow.id,
    arrowShaft.id,
    wheat.id,
    flour.id,
    bread.id,
    rawChicken.id,
    cookedChicken.id,
    birchLog.id,
    oakLog.id,
    copperOre.id,
    zincOre.id,
    brassIngot.id,
    brassSword.id,
    birchShield.id,
    leatherBoots.id,
  ],
  sells: [
    bread.id,
    flour.id,
    birchLog.id,
    copperOre.id,
    zincOre.id,
    leatherBoots.id,
    brassSword.id,
    arrowShaft.id,
    feather.id,
  ],
} satisfies MerchantDefinition;
