import type { MerchantDefinition } from "@glodvaka/domain";
import { blackIronOre } from "../items/black-iron-ore";
import { coal } from "../items/coal";
import { copperOre } from "../items/copper-ore";
import { embersteelOre } from "../items/embersteel-ore";
import { frostsilverOre } from "../items/frostsilver-ore";
import { ironOre } from "../items/iron-ore";
import { silverOre } from "../items/silver-ore";
import { zincOre } from "../items/zinc-ore";
import { hedda } from "../npcs/ironridge/hedda/npc";

export const heddaMerchant = {
  id: "hedda-merchant",
  npcId: hedda.id,
  buys: [
    blackIronOre.id,
    coal.id,
    copperOre.id,
    embersteelOre.id,
    frostsilverOre.id,
    ironOre.id,
    silverOre.id,
    zincOre.id,
  ],
  sells: [ironOre.id, coal.id, silverOre.id],
} satisfies MerchantDefinition;
