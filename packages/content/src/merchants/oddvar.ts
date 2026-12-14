import type { MerchantDefinition } from "@glodvaka/domain";
import { brassIngot } from "../items/brass-ingot";
import { coal } from "../items/coal";
import { copperOre } from "../items/copper-ore";
import { ironIngot } from "../items/iron-ingot";
import { ironOre } from "../items/iron-ore";
import { silverOre } from "../items/silver-ore";
import { silversteelIngot } from "../items/silversteel-ingot";
import { steelIngot } from "../items/steel-ingot";
import { zincOre } from "../items/zinc-ore";
import { oddvar } from "../npcs/goldvale/oddvar/npc";

export const oddvarMerchant = {
  id: "oddvar-merchant",
  npcId: oddvar.id,
  buys: [
    copperOre.id,
    zincOre.id,
    ironOre.id,
    coal.id,
    silverOre.id,
    brassIngot.id,
    ironIngot.id,
    steelIngot.id,
    silversteelIngot.id,
  ],
  sells: [copperOre.id, zincOre.id, brassIngot.id],
} satisfies MerchantDefinition;
