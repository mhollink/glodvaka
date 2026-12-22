import type { MerchantDefinition } from "@glodvaka/domain";
import { blackIronHatchet } from "../items/black-iron-hatchet";
import { blackIronPickaxe } from "../items/black-iron-pickaxe";
import { brassAxe } from "../items/brass-axe";
import { brassPickaxe } from "../items/brass-pickaxe";
import { embersteelHatchet } from "../items/embersteel-hatchet";
import { embersteelPickaxe } from "../items/embersteel-pickaxe";
import { frostsilverHatchet } from "../items/frostsilver-hatchet";
import { frostsilverPickaxe } from "../items/frostsilver-pickaxe";
import { ironHatchet } from "../items/iron-hatchet";
import { ironPickaxe } from "../items/iron-pickaxe";
import { silversteelHatchet } from "../items/silversteel-hatchet";
import { silversteelPickaxe } from "../items/silversteel-pickaxe";
import { steelHatchet } from "../items/steel-hatchet";
import { steelPickaxe } from "../items/steel-pickaxe";
import { eirikr } from "../npcs/goldvale/eirik/npc";

export const eirikrMerchant = {
  id: "eirikr-merchant",
  npcId: eirikr.id,
  buys: [
    brassAxe.id,
    brassPickaxe.id,
    ironPickaxe.id,
    ironHatchet.id,
    steelPickaxe.id,
    steelHatchet.id,
    silversteelPickaxe.id,
    silversteelHatchet.id,
    blackIronPickaxe.id,
    blackIronHatchet.id,
    frostsilverPickaxe.id,
    frostsilverHatchet.id,
    embersteelPickaxe.id,
    embersteelHatchet.id,
  ],
  sells: [brassAxe.id, brassPickaxe.id],
} satisfies MerchantDefinition;
