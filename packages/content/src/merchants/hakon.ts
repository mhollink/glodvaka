import type { MerchantDefinition } from "@glodvaka/domain";
import { blackIronBattleaxe } from "../items/black-iron-battleaxe";
import { blackIronBoots } from "../items/black-iron-boots";
import { blackIronFullHelm } from "../items/black-iron-full-helm";
import { blackIronGauntlets } from "../items/black-iron-gauntlets";
import { blackIronGreatBattleaxe } from "../items/black-iron-great-battleaxe";
import { blackIronGreatSword } from "../items/black-iron-great-sword";
import { blackIronHelmet } from "../items/black-iron-helmet";
import { blackIronIngot } from "../items/black-iron-ingot";
import { blackIronLongSword } from "../items/black-iron-long-sword";
import { blackIronMailLeggings } from "../items/black-iron-mail-leggings";
import { blackIronMailShirt } from "../items/black-iron-mail-shirt";
import { blackIronPlateCuirass } from "../items/black-iron-plate-cuirass";
import { blackIronPlateGreaves } from "../items/black-iron-plate-greaves";
import { blackIronSword } from "../items/black-iron-sword";
import { brassBattleaxe } from "../items/brass-battleaxe";
import { brassBoots } from "../items/brass-boots";
import { brassFullHelm } from "../items/brass-full-helm";
import { brassGauntlets } from "../items/brass-gauntlets";
import { brassGreatBattleaxe } from "../items/brass-great-battleaxe";
import { brassGreatSword } from "../items/brass-great-sword";
import { brassHelmet } from "../items/brass-helmet";
import { brassIngot } from "../items/brass-ingot";
import { brassLongSword } from "../items/brass-long-sword";
import { brassMailLeggings } from "../items/brass-mail-leggings";
import { brassMailShirt } from "../items/brass-mail-shirt";
import { brassPlateCuirass } from "../items/brass-plate-cuirass";
import { brassPlateGreaves } from "../items/brass-plate-greaves";
import { brassSword } from "../items/brass-sword";
import { embersteelBattleaxe } from "../items/embersteel-battleaxe";
import { embersteelBoots } from "../items/embersteel-boots";
import { embersteelFullHelm } from "../items/embersteel-full-helm";
import { embersteelGauntlets } from "../items/embersteel-gauntlets";
import { embersteelGreatBattleaxe } from "../items/embersteel-great-battleaxe";
import { embersteelGreatSword } from "../items/embersteel-great-sword";
import { embersteelHelmet } from "../items/embersteel-helmet";
import { embersteelIngot } from "../items/embersteel-ingot";
import { embersteelLongSword } from "../items/embersteel-long-sword";
import { embersteelMailLeggings } from "../items/embersteel-mail-leggings";
import { embersteelMailShirt } from "../items/embersteel-mail-shirt";
import { embersteelPlateCuirass } from "../items/embersteel-plate-cuirass";
import { embersteelPlateGreaves } from "../items/embersteel-plate-greaves";
import { embersteelSword } from "../items/embersteel-sword";
import { frostsilverBattleaxe } from "../items/frostsilver-battleaxe";
import { frostsilverBoots } from "../items/frostsilver-boots";
import { frostsilverFullHelm } from "../items/frostsilver-full-helm";
import { frostsilverGauntlets } from "../items/frostsilver-gauntlets";
import { frostsilverGreatBattleaxe } from "../items/frostsilver-great-battleaxe";
import { frostsilverGreatSword } from "../items/frostsilver-great-sword";
import { frostsilverHelmet } from "../items/frostsilver-helmet";
import { frostsilverIngot } from "../items/frostsilver-ingot";
import { frostsilverLongSword } from "../items/frostsilver-long-sword";
import { frostsilverMailLeggings } from "../items/frostsilver-mail-leggings";
import { frostsilverMailShirt } from "../items/frostsilver-mail-shirt";
import { frostsilverPlateCuirass } from "../items/frostsilver-plate-cuirass";
import { frostsilverPlateGreaves } from "../items/frostsilver-plate-greaves";
import { frostsilverSword } from "../items/frostsilver-sword";
import { ironBattleaxe } from "../items/iron-battleaxe";
import { ironBoots } from "../items/iron-boots";
import { ironFullHelm } from "../items/iron-full-helm";
import { ironGauntlets } from "../items/iron-gauntlets";
import { ironGreatBattleaxe } from "../items/iron-great-battleaxe";
import { ironGreatSword } from "../items/iron-great-sword";
import { ironHelmet } from "../items/iron-helmet";
import { ironIngot } from "../items/iron-ingot";
import { ironLongSword } from "../items/iron-long-sword";
import { ironMailLeggings } from "../items/iron-mail-leggings";
import { ironMailShirt } from "../items/iron-mail-shirt";
import { ironPlateCuirass } from "../items/iron-plate-cuirass";
import { ironPlateGreaves } from "../items/iron-plate-greaves";
import { ironSword } from "../items/iron-sword";
import { silversteelBattleaxe } from "../items/silversteel-battleaxe";
import { silversteelBoots } from "../items/silversteel-boots";
import { silversteelFullHelm } from "../items/silversteel-full-helm";
import { silversteelGauntlets } from "../items/silversteel-gauntlets";
import { silversteelGreatBattleaxe } from "../items/silversteel-great-battleaxe";
import { silversteelGreatSword } from "../items/silversteel-great-sword";
import { silversteelHelmet } from "../items/silversteel-helmet";
import { silversteelIngot } from "../items/silversteel-ingot";
import { silversteelLongSword } from "../items/silversteel-long-sword";
import { silversteelMailLeggings } from "../items/silversteel-mail-leggings";
import { silversteelMailShirt } from "../items/silversteel-mail-shirt";
import { silversteelPlateCuirass } from "../items/silversteel-plate-cuirass";
import { silversteelPlateGreaves } from "../items/silversteel-plate-greaves";
import { silversteelSword } from "../items/silversteel-sword";
import { steelBattleaxe } from "../items/steel-battleaxe";
import { steelBoots } from "../items/steel-boots";
import { steelFullHelm } from "../items/steel-full-helm";
import { steelGauntlets } from "../items/steel-gauntlets";
import { steelGreatBattleaxe } from "../items/steel-great-battleaxe";
import { steelGreatSword } from "../items/steel-great-sword";
import { steelHelmet } from "../items/steel-helmet";
import { steelIngot } from "../items/steel-ingot";
import { steelLongSword } from "../items/steel-long-sword";
import { steelMailLeggings } from "../items/steel-mail-leggings";
import { steelMailShirt } from "../items/steel-mail-shirt";
import { steelPlateCuirass } from "../items/steel-plate-cuirass";
import { steelPlateGreaves } from "../items/steel-plate-greaves";
import { steelSword } from "../items/steel-sword";
import { hakon } from "../npcs/ironridge/hakon/npc";

export const hakonMerchant = {
  id: "hakon-merchant",
  npcId: hakon.id,
  buys: [
    blackIronIngot.id,
    brassIngot.id,
    embersteelIngot.id,
    frostsilverIngot.id,
    ironIngot.id,
    silversteelIngot.id,
    steelIngot.id,
    blackIronBattleaxe.id,
    blackIronBoots.id,
    blackIronFullHelm.id,
    blackIronGauntlets.id,
    blackIronGreatBattleaxe.id,
    blackIronGreatSword.id,
    blackIronHelmet.id,
    blackIronLongSword.id,
    blackIronMailLeggings.id,
    blackIronMailShirt.id,
    blackIronPlateCuirass.id,
    blackIronPlateGreaves.id,
    blackIronSword.id,
    brassBattleaxe.id,
    brassBoots.id,
    brassFullHelm.id,
    brassGauntlets.id,
    brassGreatBattleaxe.id,
    brassGreatSword.id,
    brassHelmet.id,
    brassLongSword.id,
    brassMailLeggings.id,
    brassMailShirt.id,
    brassPlateCuirass.id,
    brassPlateGreaves.id,
    brassSword.id,
    embersteelBattleaxe.id,
    embersteelBoots.id,
    embersteelFullHelm.id,
    embersteelGauntlets.id,
    embersteelGreatBattleaxe.id,
    embersteelGreatSword.id,
    embersteelHelmet.id,
    embersteelLongSword.id,
    embersteelMailLeggings.id,
    embersteelMailShirt.id,
    embersteelPlateCuirass.id,
    embersteelPlateGreaves.id,
    embersteelSword.id,
    frostsilverBattleaxe.id,
    frostsilverBoots.id,
    frostsilverFullHelm.id,
    frostsilverGauntlets.id,
    frostsilverGreatBattleaxe.id,
    frostsilverGreatSword.id,
    frostsilverHelmet.id,
    frostsilverLongSword.id,
    frostsilverMailLeggings.id,
    frostsilverMailShirt.id,
    frostsilverPlateCuirass.id,
    frostsilverPlateGreaves.id,
    frostsilverSword.id,
    ironBattleaxe.id,
    ironBoots.id,
    ironFullHelm.id,
    ironGauntlets.id,
    ironGreatBattleaxe.id,
    ironGreatSword.id,
    ironHelmet.id,
    ironLongSword.id,
    ironMailLeggings.id,
    ironMailShirt.id,
    ironPlateCuirass.id,
    ironPlateGreaves.id,
    ironSword.id,
    silversteelBattleaxe.id,
    silversteelBoots.id,
    silversteelFullHelm.id,
    silversteelGauntlets.id,
    silversteelGreatBattleaxe.id,
    silversteelGreatSword.id,
    silversteelHelmet.id,
    silversteelLongSword.id,
    silversteelMailLeggings.id,
    silversteelMailShirt.id,
    silversteelPlateCuirass.id,
    silversteelPlateGreaves.id,
    silversteelSword.id,
    steelBattleaxe.id,
    steelBoots.id,
    steelFullHelm.id,
    steelGauntlets.id,
    steelGreatBattleaxe.id,
    steelGreatSword.id,
    steelHelmet.id,
    steelLongSword.id,
    steelMailLeggings.id,
    steelMailShirt.id,
    steelPlateCuirass.id,
    steelPlateGreaves.id,
    steelSword.id,
  ],
  sells: [
    ironIngot.id,
    steelIngot.id,
    brassSword.id,
    ironSword.id,
    brassHelmet.id,
  ],
} satisfies MerchantDefinition;
