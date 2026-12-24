import type { ActivityDefinition } from "@glodvaka/domain";
import { fightAncientFrostJotunn } from "./combat/fight-ancient-frost-jotunn";
import { fightAncientTreant } from "./combat/fight-ancient-treant";
import { fightAshHound } from "./combat/fight-ash-hound";
import { fightAshenMarksman } from "./combat/fight-ashen-marksman";
import { fightAshenWarlord } from "./combat/fight-ashen-warlord";
import { fightAshenWarrior } from "./combat/fight-ashen-warrior";
import { fightBlackBear } from "./combat/fight-black-bear";
import { fightCaveTroll } from "./combat/fight-cave-troll";
import { fightChicken } from "./combat/fight-chicken";
import { fightCinderElemental } from "./combat/fight-cinder-elemental";
import { fightCoastalRaider } from "./combat/fight-coastal-raider";
import { fightCorruptedWolf } from "./combat/fight-corrupted-wolf";
import { fightCow } from "./combat/fight-cow";
import { fightDraugar } from "./combat/fight-draugar";
import { fightDrownedSeer } from "./combat/fight-drowned-seer";
import { fightDrownedWarrior } from "./combat/fight-drowned-warrior";
import { fightFireJotunn } from "./combat/fight-fire-jotunn";
import { fightForestSpider } from "./combat/fight-forest-spider";
import { fightForestWraith } from "./combat/fight-forest-wraith";
import { fightFrostJotunn } from "./combat/fight-frost-jotunn";
import { fightFrostWolf } from "./combat/fight-frost-wolf";
import { fightFrostWraith } from "./combat/fight-frost-wraith";
import { fightGiantCrab } from "./combat/fight-giant-crab";
import { fightGiantSpider } from "./combat/fight-giant-spider";
import { fightGreyWolf } from "./combat/fight-grey-wolf";
import { fightGrjotarr } from "./combat/fight-grjotarr";
import { fightHrimnir } from "./combat/fight-hrimnir";
import { fightHuldra } from "./combat/fight-huldra";
import { fightIceTroll } from "./combat/fight-ice-troll";
import { fightInfernalGuardian } from "./combat/fight-infernal-guardian";
import { fightMountainBandit } from "./combat/fight-mountain-bandit";
import { fightMountainBear } from "./combat/fight-mountain-bear";
import { fightMountainWolf } from "./combat/fight-mountain-wolf";
import { fightOutlaw } from "./combat/fight-outlaw";
import { fightOutlawLeader } from "./combat/fight-outlaw-leader";
import { fightRaiderArcher } from "./combat/fight-raider-archer";
import { fightRaiderCaptain } from "./combat/fight-raider-captain";
import { fightRogueMiner } from "./combat/fight-rogue-miner";
import { fightRuneGuardian } from "./combat/fight-rune-guardian";
import { fightSkeleton } from "./combat/fight-skeleton";
import { fightSnowBear } from "./combat/fight-snow-bear";
import { fightStoneGolem } from "./combat/fight-stone-golem";
import { fightThornGuardian } from "./combat/fight-thorn-guardian";
import { fightVarkadr } from "./combat/fight-varkadr";
import { fightWildBoar } from "./combat/fight-wild-boar";
import { fightZombie } from "./combat/fight-zombie";
import { catchBream } from "./gathering/fishing/catch-bream";
import { catchCod } from "./gathering/fishing/catch-cod";
import { catchEldorm } from "./gathering/fishing/catch-eldorm";
import { catchFlounder } from "./gathering/fishing/catch-flounder";
import { catchHalibut } from "./gathering/fishing/catch-halibut";
import { catchHerring } from "./gathering/fishing/catch-herring";
import { catchIskarr } from "./gathering/fishing/catch-iskarr";
import { catchPike } from "./gathering/fishing/catch-pike";
import { catchSalmon } from "./gathering/fishing/catch-salmon";
import { catchTrout } from "./gathering/fishing/catch-trout";
import { gatherAshcap } from "./gathering/foraging/gather-ashcap";
import { gatherBilberries } from "./gathering/foraging/gather-bilberries";
import { gatherBlackbriarBerries } from "./gathering/foraging/gather-blackbriar-berries";
import { gatherChanterelle } from "./gathering/foraging/gather-chanterelle";
import { gatherCloudberries } from "./gathering/foraging/gather-cloudberries";
import { gatherDulse } from "./gathering/foraging/gather-dulse";
import { gatherElderberries } from "./gathering/foraging/gather-elderberries";
import { gatherHuldrasCrown } from "./gathering/foraging/gather-huldras-crown";
import { gatherKelp } from "./gathering/foraging/gather-kelp";
import { gatherMooncap } from "./gathering/foraging/gather-mooncap";
import { gatherMorel } from "./gathering/foraging/gather-morel";
import { gatherSeaLettuce } from "./gathering/foraging/gather-sea-lettuce";
import { gatherWheat } from "./gathering/foraging/gather-wheat";
import { mineBlackIron } from "./gathering/mining/mine-black-iron";
import { mineCoal } from "./gathering/mining/mine-coal";
import { mineCopper } from "./gathering/mining/mine-copper";
import { mineEmbersteel } from "./gathering/mining/mine-embersteel";
import { mineFrostsilver } from "./gathering/mining/mine-frostsilver";
import { mineIron } from "./gathering/mining/mine-iron";
import { mineSilverOre } from "./gathering/mining/mine-silver";
import { mineZinc } from "./gathering/mining/mine-zinc";
import { chopBirch } from "./gathering/woodcutting/chop-birch";
import { chopElderwood } from "./gathering/woodcutting/chop-elderwood";
import { chopIronwood } from "./gathering/woodcutting/chop-ironwood";
import { chopOak } from "./gathering/woodcutting/chop-oak";
import { chopPine } from "./gathering/woodcutting/chop-pine";
import { chopWillow } from "./gathering/woodcutting/chop-willow";
import { chopYew } from "./gathering/woodcutting/chop-yew";
import { bakeBread } from "./production/cooking/bake-bread";
import { cookAshcapHunterStew } from "./production/cooking/cook-ashcap-hunter-stew";
import { cookBearMeat } from "./production/cooking/cook-bear-meat";
import { cookBeef } from "./production/cooking/cook-beef";
import { cookBeefStew } from "./production/cooking/cook-beef-stew";
import { cookBilberryBread } from "./production/cooking/cook-bilberry-bread";
import { cookBlackbriarPie } from "./production/cooking/cook-blackbriar-pie";
import { cookBream } from "./production/cooking/cook-bream";
import { cookBreamOnHearthbread } from "./production/cooking/cook-bream-on-hearthbread";
import { cookChanterelleSoup } from "./production/cooking/cook-chanterelle-soup";
import { cookChicken } from "./production/cooking/cook-chicken";
import { cookChickenFlatbread } from "./production/cooking/cook-chicken-flatbread";
import { cookCloudberryPie } from "./production/cooking/cook-cloudberry-pie";
import { cookCoastalFishSoup } from "./production/cooking/cook-coastal-fish-soup";
import { cookCod } from "./production/cooking/cook-cod";
import { cookCodChowder } from "./production/cooking/cook-cod-chowder";
import { cookDulseFishBroth } from "./production/cooking/cook-dulse-fish-broth";
import { cookElderberries } from "./production/cooking/cook-elderberries";
import { cookEldorm } from "./production/cooking/cook-eldorm";
import { cookEldormGrandFeast } from "./production/cooking/cook-eldorm-grand-feast";
import { cookFlounder } from "./production/cooking/cook-flounder";
import { cookHalibut } from "./production/cooking/cook-halibut";
import { cookHalibutFeast } from "./production/cooking/cook-halibut-feast";
import { cookHerring } from "./production/cooking/cook-herring";
import { cookHuldrasFeast } from "./production/cooking/cook-huldras-feast";
import { cookHunterStew } from "./production/cooking/cook-hunter-stew";
import { cookIskarr } from "./production/cooking/cook-iskarr";
import { cookIskarrFeast } from "./production/cooking/cook-iskarr-feast";
import { cookMooncapStew } from "./production/cooking/cook-mooncap-stew";
import { cookPike } from "./production/cooking/cook-pike";
import { cookPork } from "./production/cooking/cook-pork";
import { cookPorkAndMorelStew } from "./production/cooking/cook-pork-and-morel-stew";
import { cookSalmon } from "./production/cooking/cook-salmon";
import { cookSalmonAndKelp } from "./production/cooking/cook-salmon-and-kelp";
import { cookTrout } from "./production/cooking/cook-trout";
import { millFlour } from "./production/cooking/mill-flour";
import { makeBlackIronIngots } from "./production/smithing/make-black-iron-ingots";
import { makeBrassIngots } from "./production/smithing/make-brass-ingots";
import { makeEmbersteelIngots } from "./production/smithing/make-embersteel-ingots";
import { makeFrostsilverIngots } from "./production/smithing/make-frostsilver-ingots";
import { makeIronIngots } from "./production/smithing/make-iron-ingots";
import { makeSilversteelIngots } from "./production/smithing/make-silversteel-ingots";
import { makeSteelIngots } from "./production/smithing/make-steel-ingots";
import { smithBlackIronBattleaxe } from "./production/smithing/smith-black-iron-battleaxe";
import { smithBlackIronBoots } from "./production/smithing/smith-black-iron-boots";
import { smithBlackIronFullHelm } from "./production/smithing/smith-black-iron-full-helm";
import { smithBlackIronGauntlets } from "./production/smithing/smith-black-iron-gauntlets";
import { smithBlackIronGreatBattleaxe } from "./production/smithing/smith-black-iron-great-battleaxe";
import { smithBlackIronGreatSword } from "./production/smithing/smith-black-iron-great-sword";
import { smithBlackIronHatchet } from "./production/smithing/smith-black-iron-hatchet";
import { smithBlackIronHelmet } from "./production/smithing/smith-black-iron-helmet";
import { smithBlackIronLongSword } from "./production/smithing/smith-black-iron-long-sword";
import { smithBlackIronMailLeggings } from "./production/smithing/smith-black-iron-mail-leggings";
import { smithBlackIronMailShirt } from "./production/smithing/smith-black-iron-mail-shirt";
import { smithBlackIronPickaxe } from "./production/smithing/smith-black-iron-pickaxe";
import { smithBlackIronPlateCuirass } from "./production/smithing/smith-black-iron-plate-cuirass";
import { smithBlackIronPlateGreaves } from "./production/smithing/smith-black-iron-plate-greaves";
import { smithBlackIronSword } from "./production/smithing/smith-black-iron-sword";
import { smithBrassAxe } from "./production/smithing/smith-brass-axe";
import { smithBrassBattleaxe } from "./production/smithing/smith-brass-battleaxe";
import { smithBrassBoots } from "./production/smithing/smith-brass-boots";
import { smithBrassFullHelm } from "./production/smithing/smith-brass-full-helm";
import { smithBrassGauntlets } from "./production/smithing/smith-brass-gauntlets";
import { smithBrassGreatBattleaxe } from "./production/smithing/smith-brass-great-battleaxe";
import { smithBrassGreatSword } from "./production/smithing/smith-brass-great-sword";
import { smithBrassHelmet } from "./production/smithing/smith-brass-helmet";
import { smithBrassLongSword } from "./production/smithing/smith-brass-long-sword";
import { smithBrassMailLeggings } from "./production/smithing/smith-brass-mail-leggings";
import { smithBrassMailShirt } from "./production/smithing/smith-brass-mail-shirt";
import { smithBrassPickaxe } from "./production/smithing/smith-brass-pickaxe";
import { smithBrassPlateCuirass } from "./production/smithing/smith-brass-plate-cuirass";
import { smithBrassPlateGreaves } from "./production/smithing/smith-brass-plate-greaves";
import { smithBrassSword } from "./production/smithing/smith-brass-sword";
import { smithEmbersteelBattleaxe } from "./production/smithing/smith-embersteel-battleaxe";
import { smithEmbersteelBoots } from "./production/smithing/smith-embersteel-boots";
import { smithEmbersteelFullHelm } from "./production/smithing/smith-embersteel-full-helm";
import { smithEmbersteelGauntlets } from "./production/smithing/smith-embersteel-gauntlets";
import { smithEmbersteelGreatBattleaxe } from "./production/smithing/smith-embersteel-great-battleaxe";
import { smithEmbersteelGreatSword } from "./production/smithing/smith-embersteel-great-sword";
import { smithEmbersteelHatchet } from "./production/smithing/smith-embersteel-hatchet";
import { smithEmbersteelHelmet } from "./production/smithing/smith-embersteel-helmet";
import { smithEmbersteelLongSword } from "./production/smithing/smith-embersteel-long-sword";
import { smithEmbersteelMailLeggings } from "./production/smithing/smith-embersteel-mail-leggings";
import { smithEmbersteelMailShirt } from "./production/smithing/smith-embersteel-mail-shirt";
import { smithEmbersteelPickaxe } from "./production/smithing/smith-embersteel-pickaxe";
import { smithEmbersteelPlateCuirass } from "./production/smithing/smith-embersteel-plate-cuirass";
import { smithEmbersteelPlateGreaves } from "./production/smithing/smith-embersteel-plate-greaves";
import { smithEmbersteelSword } from "./production/smithing/smith-embersteel-sword";
import { smithFrostsilverBattleaxe } from "./production/smithing/smith-frostsilver-battleaxe";
import { smithFrostsilverBoots } from "./production/smithing/smith-frostsilver-boots";
import { smithFrostsilverFullHelm } from "./production/smithing/smith-frostsilver-full-helm";
import { smithFrostsilverGauntlets } from "./production/smithing/smith-frostsilver-gauntlets";
import { smithFrostsilverGreatBattleaxe } from "./production/smithing/smith-frostsilver-great-battleaxe";
import { smithFrostsilverGreatSword } from "./production/smithing/smith-frostsilver-great-sword";
import { smithFrostsilverHatchet } from "./production/smithing/smith-frostsilver-hatchet";
import { smithFrostsilverHelmet } from "./production/smithing/smith-frostsilver-helmet";
import { smithFrostsilverLongSword } from "./production/smithing/smith-frostsilver-long-sword";
import { smithFrostsilverMailLeggings } from "./production/smithing/smith-frostsilver-mail-leggings";
import { smithFrostsilverMailShirt } from "./production/smithing/smith-frostsilver-mail-shirt";
import { smithFrostsilverPickaxe } from "./production/smithing/smith-frostsilver-pickaxe";
import { smithFrostsilverPlateCuirass } from "./production/smithing/smith-frostsilver-plate-cuirass";
import { smithFrostsilverPlateGreaves } from "./production/smithing/smith-frostsilver-plate-greaves";
import { smithFrostsilverSword } from "./production/smithing/smith-frostsilver-sword";
import { smithIronBattleaxe } from "./production/smithing/smith-iron-battleaxe";
import { smithIronBoots } from "./production/smithing/smith-iron-boots";
import { smithIronFullHelm } from "./production/smithing/smith-iron-full-helm";
import { smithIronGauntlets } from "./production/smithing/smith-iron-gauntlets";
import { smithIronGreatBattleaxe } from "./production/smithing/smith-iron-great-battleaxe";
import { smithIronGreatSword } from "./production/smithing/smith-iron-great-sword";
import { smithIronHatchet } from "./production/smithing/smith-iron-hatchet";
import { smithIronHelmet } from "./production/smithing/smith-iron-helmet";
import { smithIronLongSword } from "./production/smithing/smith-iron-long-sword";
import { smithIronMailLeggings } from "./production/smithing/smith-iron-mail-leggings";
import { smithIronMailShirt } from "./production/smithing/smith-iron-mail-shirt";
import { smithIronPickaxe } from "./production/smithing/smith-iron-pickaxe";
import { smithIronPlateCuirass } from "./production/smithing/smith-iron-plate-cuirass";
import { smithIronPlateGreaves } from "./production/smithing/smith-iron-plate-greaves";
import { smithIronSword } from "./production/smithing/smith-iron-sword";
import { smithSilversteelBattleaxe } from "./production/smithing/smith-silversteel-battleaxe";
import { smithSilversteelBoots } from "./production/smithing/smith-silversteel-boots";
import { smithSilversteelFullHelm } from "./production/smithing/smith-silversteel-full-helm";
import { smithSilversteelGauntlets } from "./production/smithing/smith-silversteel-gauntlets";
import { smithSilversteelGreatBattleaxe } from "./production/smithing/smith-silversteel-great-battleaxe";
import { smithSilversteelGreatSword } from "./production/smithing/smith-silversteel-great-sword";
import { smithSilversteelHatchet } from "./production/smithing/smith-silversteel-hatchet";
import { smithSilversteelHelmet } from "./production/smithing/smith-silversteel-helmet";
import { smithSilversteelLongSword } from "./production/smithing/smith-silversteel-long-sword";
import { smithSilversteelMailLeggings } from "./production/smithing/smith-silversteel-mail-leggings";
import { smithSilversteelMailShirt } from "./production/smithing/smith-silversteel-mail-shirt";
import { smithSilversteelPickaxe } from "./production/smithing/smith-silversteel-pickaxe";
import { smithSilversteelPlateCuirass } from "./production/smithing/smith-silversteel-plate-cuirass";
import { smithSilversteelPlateGreaves } from "./production/smithing/smith-silversteel-plate-greaves";
import { smithSilversteelSword } from "./production/smithing/smith-silversteel-sword";
import { smithSteelBattleaxe } from "./production/smithing/smith-steel-battleaxe";
import { smithSteelBoots } from "./production/smithing/smith-steel-boots";
import { smithSteelFullHelm } from "./production/smithing/smith-steel-full-helm";
import { smithSteelGauntlets } from "./production/smithing/smith-steel-gauntlets";
import { smithSteelGreatBattleaxe } from "./production/smithing/smith-steel-great-battleaxe";
import { smithSteelGreatSword } from "./production/smithing/smith-steel-great-sword";
import { smithSteelHatchet } from "./production/smithing/smith-steel-hatchet";
import { smithSteelHelmet } from "./production/smithing/smith-steel-helmet";
import { smithSteelLongSword } from "./production/smithing/smith-steel-long-sword";
import { smithSteelMailLeggings } from "./production/smithing/smith-steel-mail-leggings";
import { smithSteelMailShirt } from "./production/smithing/smith-steel-mail-shirt";
import { smithSteelPickaxe } from "./production/smithing/smith-steel-pickaxe";
import { smithSteelPlateCuirass } from "./production/smithing/smith-steel-plate-cuirass";
import { smithSteelPlateGreaves } from "./production/smithing/smith-steel-plate-greaves";
import { smithSteelSword } from "./production/smithing/smith-steel-sword";
import { craftArrowShafts } from "./production/woodworking/craft-arrow-shafts";
import { craftBirchHandle } from "./production/woodworking/craft-birch-handle";
import { craftBirchShield } from "./production/woodworking/craft-birch-shield";
import { craftElderwoodArrowShafts } from "./production/woodworking/craft-elderwood-arrow-shafts";
import { craftElderwoodHandle } from "./production/woodworking/craft-elderwood-handle";
import { craftElderwoodShield } from "./production/woodworking/craft-elderwood-shield";
import { craftIronwoodArrowShafts } from "./production/woodworking/craft-ironwood-arrow-shafts";
import { craftIronwoodHandle } from "./production/woodworking/craft-ironwood-handle";
import { craftIronwoodShield } from "./production/woodworking/craft-ironwood-shield";
import { craftOakArrowShafts } from "./production/woodworking/craft-oak-arrow-shafts";
import { craftOakHandle } from "./production/woodworking/craft-oak-handle";
import { craftOakShield } from "./production/woodworking/craft-oak-shield";
import { craftPineArrowShafts } from "./production/woodworking/craft-pine-arrow-shafts";
import { craftPineHandle } from "./production/woodworking/craft-pine-handle";
import { craftPineShield } from "./production/woodworking/craft-pine-shield";
import { craftReinforcedBirchShield } from "./production/woodworking/craft-reinforced-birch-shield";
import { craftReinforcedElderwoodShield } from "./production/woodworking/craft-reinforced-elderwood-shield";
import { craftReinforcedIronwoodShield } from "./production/woodworking/craft-reinforced-ironwood-shield";
import { craftReinforcedOakShield } from "./production/woodworking/craft-reinforced-oak-shield";
import { craftReinforcedPineShield } from "./production/woodworking/craft-reinforced-pine-shield";
import { craftReinforcedWillowShield } from "./production/woodworking/craft-reinforced-willow-shield";
import { craftReinforcedYewShield } from "./production/woodworking/craft-reinforced-yew-shield";
import { craftWillowArrowShafts } from "./production/woodworking/craft-willow-arrow-shafts";
import { craftWillowHandle } from "./production/woodworking/craft-willow-handle";
import { craftWillowShield } from "./production/woodworking/craft-willow-shield";
import { craftYewArrowShafts } from "./production/woodworking/craft-yew-arrow-shafts";
import { craftYewHandle } from "./production/woodworking/craft-yew-handle";
import { craftYewShield } from "./production/woodworking/craft-yew-shield";
import { fletchBlackIronArrows } from "./production/woodworking/fletch-black-iron-arrows";
import { fletchBrassArrows } from "./production/woodworking/fletch-brass-arrows";
import { fletchEmbersteelArrows } from "./production/woodworking/fletch-embersteel-arrows";
import { fletchFrostsilverArrows } from "./production/woodworking/fletch-frostsilver-arrows";
import { fletchIronArrows } from "./production/woodworking/fletch-iron-arrows";
import { fletchSilversteelArrows } from "./production/woodworking/fletch-silversteel-arrows";
import { fletchSteelArrows } from "./production/woodworking/fletch-steel-arrows";
import { craftBirchPlank } from "./production/woodworking/make-birch-plank";
import { craftElderwoodPlank } from "./production/woodworking/make-elderwood-plank";
import { craftIronwoodPlank } from "./production/woodworking/make-ironwood-plank";
import { craftOakPlank } from "./production/woodworking/make-oak-plank";
import { craftPinePlank } from "./production/woodworking/make-pine-plank";
import { craftWillowPlank } from "./production/woodworking/make-willow-plank";
import { craftYewPlank } from "./production/woodworking/make-yew-plank";

export const activities = [
  cookAshcapHunterStew,
  cookBeefStew,
  cookBilberryBread,
  cookBlackbriarPie,
  cookChanterelleSoup,
  cookChickenFlatbread,
  cookCloudberryPie,
  cookCoastalFishSoup,
  cookCod,
  cookCodChowder,
  cookDulseFishBroth,
  cookEldorm,
  cookEldormGrandFeast,
  cookFlounder,
  cookHalibut,
  cookHalibutFeast,
  cookHuldrasFeast,
  cookHunterStew,
  cookIskarr,
  cookIskarrFeast,
  cookMooncapStew,
  cookPorkAndMorelStew,
  cookSalmon,
  cookSalmonAndKelp,
  cookTrout,
  fightBlackBear,
  fightChicken,
  fightCow,
  fightDraugar,
  fightGreyWolf,
  fightOutlaw,
  fightOutlawLeader,
  fightSkeleton,
  fightWildBoar,
  fightZombie,
  catchBream,
  catchHerring,
  catchPike,
  catchTrout,
  catchSalmon,
  catchIskarr,
  catchHalibut,
  catchFlounder,
  catchEldorm,
  catchCod,
  gatherBilberries,
  gatherElderberries,
  gatherWheat,
  gatherSeaLettuce,
  gatherMorel,
  gatherMooncap,
  gatherHuldrasCrown,
  gatherDulse,
  gatherCloudberries,
  gatherChanterelle,
  gatherBlackbriarBerries,
  gatherAshcap,
  gatherKelp,
  mineCopper,
  mineEmbersteel,
  mineFrostsilver,
  mineCoal,
  mineSilverOre,
  mineBlackIron,
  mineZinc,
  mineIron,
  chopBirch,
  chopOak,
  chopWillow,
  chopIronwood,
  chopElderwood,
  chopYew,
  chopPine,
  bakeBread,
  cookBearMeat,
  cookBeef,
  cookBream,
  cookChicken,
  cookElderberries,
  cookHerring,
  cookPike,
  cookPork,
  cookBreamOnHearthbread,
  millFlour,
  makeBrassIngots,
  smithBrassSword,
  smithBrassAxe,
  smithBrassLongSword,
  smithBrassHelmet,
  smithBrassBattleaxe,
  smithBrassMailShirt,
  smithBrassMailLeggings,
  smithBrassBoots,
  smithBrassGauntlets,
  smithBrassGreatSword,
  smithBrassFullHelm,
  smithBrassGreatBattleaxe,
  smithBrassPlateGreaves,
  smithBrassPlateCuirass,
  makeIronIngots,
  smithIronSword,
  smithIronLongSword,
  smithIronHelmet,
  smithIronBattleaxe,
  smithIronMailShirt,
  smithIronMailLeggings,
  smithIronBoots,
  smithIronGauntlets,
  smithIronGreatSword,
  smithIronFullHelm,
  smithIronGreatBattleaxe,
  smithIronPlateGreaves,
  smithIronPlateCuirass,
  makeSteelIngots,
  smithSteelSword,
  smithSteelLongSword,
  smithSteelHelmet,
  smithSteelBattleaxe,
  smithSteelMailShirt,
  smithSteelMailLeggings,
  smithSteelBoots,
  smithSteelGauntlets,
  smithSteelGreatSword,
  smithSteelFullHelm,
  makeSilversteelIngots,
  smithSteelGreatBattleaxe,
  smithSilversteelSword,
  smithSteelPlateGreaves,
  smithSilversteelLongSword,
  smithSilversteelHelmet,
  smithSteelPlateCuirass,
  smithSilversteelBattleaxe,
  smithSilversteelMailShirt,
  smithSilversteelMailLeggings,
  smithSilversteelBoots,
  smithSilversteelGauntlets,
  smithSilversteelGreatSword,
  smithSilversteelFullHelm,
  makeBlackIronIngots,
  smithSilversteelGreatBattleaxe,
  smithBlackIronSword,
  smithSilversteelPlateGreaves,
  smithBlackIronLongSword,
  smithBlackIronHelmet,
  smithSilversteelPlateCuirass,
  smithBlackIronBattleaxe,
  smithBlackIronMailShirt,
  smithBlackIronMailLeggings,
  smithBlackIronBoots,
  smithBlackIronGauntlets,
  smithBlackIronGreatSword,
  smithBlackIronFullHelm,
  makeFrostsilverIngots,
  smithBlackIronGreatBattleaxe,
  smithBlackIronPlateGreaves,
  smithFrostsilverSword,
  smithFrostsilverLongSword,
  smithBlackIronPlateCuirass,
  smithFrostsilverHelmet,
  smithFrostsilverBattleaxe,
  smithFrostsilverMailShirt,
  smithFrostsilverMailLeggings,
  smithFrostsilverBoots,
  smithFrostsilverGauntlets,
  smithFrostsilverGreatSword,
  smithFrostsilverFullHelm,
  smithFrostsilverGreatBattleaxe,
  smithFrostsilverPlateGreaves,
  smithFrostsilverPlateCuirass,
  makeEmbersteelIngots,
  smithEmbersteelSword,
  smithEmbersteelLongSword,
  smithEmbersteelHelmet,
  smithEmbersteelBattleaxe,
  smithEmbersteelMailShirt,
  smithEmbersteelMailLeggings,
  smithEmbersteelBoots,
  smithEmbersteelGauntlets,
  smithEmbersteelGreatSword,
  smithEmbersteelFullHelm,
  smithEmbersteelGreatBattleaxe,
  smithEmbersteelPlateGreaves,
  smithEmbersteelPlateCuirass,
  craftArrowShafts,
  craftOakArrowShafts,
  craftWillowArrowShafts,
  craftPineArrowShafts,
  craftYewArrowShafts,
  craftIronwoodArrowShafts,
  craftElderwoodArrowShafts,
  craftBirchPlank,
  craftBirchShield,
  craftOakPlank,
  craftReinforcedBirchShield,
  craftOakShield,
  craftReinforcedOakShield,
  craftWillowPlank,
  craftWillowShield,
  craftReinforcedWillowShield,
  craftPinePlank,
  craftPineShield,
  craftReinforcedPineShield,
  craftYewPlank,
  craftYewShield,
  craftReinforcedYewShield,
  craftIronwoodPlank,
  craftIronwoodShield,
  craftReinforcedIronwoodShield,
  craftElderwoodPlank,
  craftElderwoodShield,
  craftReinforcedElderwoodShield,
  fletchBrassArrows,
  fletchIronArrows,
  fletchSteelArrows,
  fletchBlackIronArrows,
  fletchSilversteelArrows,
  fletchFrostsilverArrows,
  fletchEmbersteelArrows,
  fightForestSpider,
  fightGiantSpider,
  fightMountainWolf,
  fightMountainBear,
  fightRogueMiner,
  fightMountainBandit,
  fightCaveTroll,
  fightStoneGolem,
  fightGiantCrab,
  fightCoastalRaider,
  fightRaiderArcher,
  fightRaiderCaptain,
  fightDrownedWarrior,
  fightDrownedSeer,
  fightFrostWolf,
  fightSnowBear,
  fightIceTroll,
  fightFrostWraith,
  fightFrostJotunn,
  fightAncientFrostJotunn,
  fightCorruptedWolf,
  fightForestWraith,
  fightHuldra,
  fightThornGuardian,
  fightAncientTreant,
  fightRuneGuardian,
  fightAshHound,
  fightCinderElemental,
  fightAshenWarrior,
  fightAshenMarksman,
  fightAshenWarlord,
  fightFireJotunn,
  fightInfernalGuardian,
  fightGrjotarr,
  fightHrimnir,
  fightVarkadr,
  craftBirchHandle,
  smithBrassPickaxe,
  craftOakHandle,
  smithIronPickaxe,
  smithIronHatchet,
  craftWillowHandle,
  smithSteelPickaxe,
  smithSteelHatchet,
  craftPineHandle,
  smithSilversteelPickaxe,
  smithSilversteelHatchet,
  craftYewHandle,
  smithBlackIronPickaxe,
  smithBlackIronHatchet,
  craftIronwoodHandle,
  smithFrostsilverPickaxe,
  smithFrostsilverHatchet,
  craftElderwoodHandle,
  smithEmbersteelPickaxe,
  smithEmbersteelHatchet,
] satisfies ActivityDefinition[];
