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
import { signe } from "../npcs/ashenfields/signe/npc";

export const signeMerchant = {
  id: "signe-merchant",
  npcId: signe.id,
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
  sells: [
    ironHatchet.id,
    ironPickaxe.id,
    steelHatchet.id,
    steelPickaxe.id,
    silversteelHatchet.id,
    silversteelPickaxe.id,
  ],
} satisfies MerchantDefinition;
