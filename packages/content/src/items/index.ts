import type { ItemDefinition } from "@glodvaka/domain";

import { amuletOfQuietRest } from "./amulet-of-quiet-rest";
import { ancientAmulet } from "./ancient-amulet";
import { arrowShaft } from "./arrow-shaft";
import { ashcap } from "./ashcap";
import { ashcapHunterStew } from "./ashcap-hunter-stew";
import { ashenGreatSword } from "./ashen-great-sword";
import { ashenKingsCuirass } from "./ashen-kings-cuirass";
import { bearClaw } from "./bear-claw";
import { bearPelt } from "./bear-pelt";
import { beefStew } from "./beef-stew";
import { bilberries } from "./bilberries";
import { bilberryBread } from "./bilberry-bread";
import { birchHandle } from "./birch-handle";
import { birchLog } from "./birch-log";
import { birchPlank } from "./birch-plank";
import { birchShield } from "./birch-shield";
import { blackIronArrow } from "./black-iron-arrow";
import { blackIronBattleaxe } from "./black-iron-battleaxe";
import { blackIronBoots } from "./black-iron-boots";
import { blackIronFullHelm } from "./black-iron-full-helm";
import { blackIronGauntlets } from "./black-iron-gauntlets";
import { blackIronGreatBattleaxe } from "./black-iron-great-battleaxe";
import { blackIronGreatSword } from "./black-iron-great-sword";
import { blackIronHatchet } from "./black-iron-hatchet";
import { blackIronHelmet } from "./black-iron-helmet";
import { blackIronIngot } from "./black-iron-ingot";
import { blackIronLongSword } from "./black-iron-long-sword";
import { blackIronMailLeggings } from "./black-iron-mail-leggings";
import { blackIronMailShirt } from "./black-iron-mail-shirt";
import { blackIronOre } from "./black-iron-ore";
import { blackIronPickaxe } from "./black-iron-pickaxe";
import { blackIronPlateCuirass } from "./black-iron-plate-cuirass";
import { blackIronPlateGreaves } from "./black-iron-plate-greaves";
import { blackIronSword } from "./black-iron-sword";
import { blackbriarBerries } from "./blackbriar-berries";
import { blackbriarPie } from "./blackbriar-pie";
import { boarHide } from "./boar-hide";
import { boarTusk } from "./boar-tusk";
import { bones } from "./bones";
import { brassArrow } from "./brass-arrow";
import { brassAxe } from "./brass-axe";
import { brassBattleaxe } from "./brass-battleaxe";
import { brassBoots } from "./brass-boots";
import { brassFullHelm } from "./brass-full-helm";
import { brassGauntlets } from "./brass-gauntlets";
import { brassGreatBattleaxe } from "./brass-great-battleaxe";
import { brassGreatSword } from "./brass-great-sword";
import { brassHelmet } from "./brass-helmet";
import { brassIngot } from "./brass-ingot";
import { brassLongSword } from "./brass-long-sword";
import { brassMailLeggings } from "./brass-mail-leggings";
import { brassMailShirt } from "./brass-mail-shirt";
import { brassPickaxe } from "./brass-pickaxe";
import { brassPlateCuirass } from "./brass-plate-cuirass";
import { brassPlateGreaves } from "./brass-plate-greaves";
import { brassSword } from "./brass-sword";
import { bread } from "./bread";
import { breamOnHeartbread } from "./bream-on-heartbread";
import { chanterelle } from "./chanterelle";
import { chanterelleSoup } from "./chanterelle-soup";
import { chickenFlatbread } from "./chicken-flatbread";
import { clothScraps } from "./cloth-scraps";
import { cloudberries } from "./cloudberries";
import { cloudberryPie } from "./cloudberry-pie";
import { coal } from "./coal";
import { coastalFishSoup } from "./coastal-fish-soup";
import { codChowder } from "./cod-chowder";
import { cookedBearMeat } from "./cooked-bear-meat";
import { cookedBeef } from "./cooked-beef";
import { cookedBream } from "./cooked-bream";
import { cookedChicken } from "./cooked-chicken";
import { cookedCod } from "./cooked-cod";
import { cookedElderberries } from "./cooked-elderberries";
import { cookedEldorm } from "./cooked-eldorm";
import { cookedFlounder } from "./cooked-flounder";
import { cookedHalibut } from "./cooked-halibut";
import { cookedHerring } from "./cooked-herring";
import { cookedIskarr } from "./cooked-iskarr";
import { cookedPike } from "./cooked-pike";
import { cookedPork } from "./cooked-pork";
import { cookedSalmon } from "./cooked-salmon";
import { cookedTrout } from "./cooked-trout";
import { copperOre } from "./copper-ore";
import { corruptedHeart } from "./corrupted-heart";
import { cowhide } from "./cowhide";
import { drownedAmulet } from "./drowned-amulet";
import { dulse } from "./dulse";
import { dulseFishBroth } from "./dulse-fish-broth";
import { elderberries } from "./elderberries";
import { elderwoodHandle } from "./elderwood-handle";
import { elderwoodLog } from "./elderwood-log";
import { elderwoodPlank } from "./elderwood-plank";
import { elderwoodShield } from "./elderwood-shield";
import { eldormGrandFeast } from "./eldorm-grand-feast";
import { emberbloom } from "./emberbloom";
import { embersteelArrow } from "./embersteel-arrow";
import { embersteelBattleaxe } from "./embersteel-battleaxe";
import { embersteelBoots } from "./embersteel-boots";
import { embersteelFullHelm } from "./embersteel-full-helm";
import { embersteelGauntlets } from "./embersteel-gauntlets";
import { embersteelGreatBattleaxe } from "./embersteel-great-battleaxe";
import { embersteelGreatSword } from "./embersteel-great-sword";
import { embersteelHatchet } from "./embersteel-hatchet";
import { embersteelHelmet } from "./embersteel-helmet";
import { embersteelIngot } from "./embersteel-ingot";
import { embersteelLongSword } from "./embersteel-long-sword";
import { embersteelMailLeggings } from "./embersteel-mail-leggings";
import { embersteelMailShirt } from "./embersteel-mail-shirt";
import { embersteelOre } from "./embersteel-ore";
import { embersteelPickaxe } from "./embersteel-pickaxe";
import { embersteelPlateCuirass } from "./embersteel-plate-cuirass";
import { embersteelPlateGreaves } from "./embersteel-plate-greaves";
import { embersteelSword } from "./embersteel-sword";
import { eternalEmber } from "./eternal-ember";
import { feather } from "./feather";
import { flour } from "./flour";
import { fragmentOfABurialRune } from "./fragment-of-a-burial-rune";
import { frostboundGreatShield } from "./frostbound-great-shield";
import { frostboundRing } from "./frostbound-ring";
import { frostsilverArrow } from "./frostsilver-arrow";
import { frostsilverBattleaxe } from "./frostsilver-battleaxe";
import { frostsilverBoots } from "./frostsilver-boots";
import { frostsilverFullHelm } from "./frostsilver-full-helm";
import { frostsilverGauntlets } from "./frostsilver-gauntlets";
import { frostsilverGreatBattleaxe } from "./frostsilver-great-battleaxe";
import { frostsilverGreatSword } from "./frostsilver-great-sword";
import { frostsilverHatchet } from "./frostsilver-hatchet";
import { frostsilverHelmet } from "./frostsilver-helmet";
import { frostsilverIngot } from "./frostsilver-ingot";
import { frostsilverLongSword } from "./frostsilver-long-sword";
import { frostsilverMailLeggings } from "./frostsilver-mail-leggings";
import { frostsilverMailShirt } from "./frostsilver-mail-shirt";
import { frostsilverOre } from "./frostsilver-ore";
import { frostsilverPickaxe } from "./frostsilver-pickaxe";
import { frostsilverPlateCuirass } from "./frostsilver-plate-cuirass";
import { frostsilverPlateGreaves } from "./frostsilver-plate-greaves";
import { frostsilverSword } from "./frostsilver-sword";
import { halibutFeast } from "./halibut-feast";
import { heartOfWinter } from "./heart-of-winter";
import { hrimleaf } from "./hrimleaf";
import { huldrasCrown } from "./huldras-crown";
import { huldrasFeast } from "./huldras-feast";
import { hunterStew } from "./hunter-stew";
import { infernalCuirass } from "./infernal-cuirass";
import { inscribedBarrowShard } from "./inscribed-barrow-shard";
import { ironArrow } from "./iron-arrow";
import { ironBattleaxe } from "./iron-battleaxe";
import { ironBoots } from "./iron-boots";
import { ironFullHelm } from "./iron-full-helm";
import { ironGauntlets } from "./iron-gauntlets";
import { ironGreatBattleaxe } from "./iron-great-battleaxe";
import { ironGreatSword } from "./iron-great-sword";
import { ironHatchet } from "./iron-hatchet";
import { ironHelmet } from "./iron-helmet";
import { ironIngot } from "./iron-ingot";
import { ironLongSword } from "./iron-long-sword";
import { ironMailLeggings } from "./iron-mail-leggings";
import { ironMailShirt } from "./iron-mail-shirt";
import { ironOre } from "./iron-ore";
import { ironPickaxe } from "./iron-pickaxe";
import { ironPlateCuirass } from "./iron-plate-cuirass";
import { ironPlateGreaves } from "./iron-plate-greaves";
import { ironSword } from "./iron-sword";
import { ironwoodHandle } from "./ironwood-handle";
import { ironwoodLog } from "./ironwood-log";
import { ironwoodPlank } from "./ironwood-plank";
import { ironwoodShield } from "./ironwood-shield";
import { iskarrFeast } from "./iskarr-feast";
import { jotunnBattleaxe } from "./jotunn-battleaxe";
import { kelp } from "./kelp";
import { leatherBoots } from "./leather-boots";
import { missingMinersPendant } from "./missing-miners-pendant";
import { mooncap } from "./mooncap";
import { mooncapStew } from "./mooncap-stew";
import { moonwort } from "./moonwort";
import { morel } from "./morel";
import { mountainKingsGreatBattleaxe } from "./mountain-kings-great-battleaxe";
import { mugwort } from "./mugwort";
import { oakHandle } from "./oak-handle";
import { oakLog } from "./oak-log";
import { oakPlank } from "./oak-plank";
import { oakShield } from "./oak-shield";
import { oldRod } from "./old-rod";
import { outlawDispatch } from "./outlaw-dispatch";
import { outlawSignetRing } from "./outlaw-signet-ring";
import { pineHandle } from "./pine-handle";
import { pineLog } from "./pine-log";
import { pinePlank } from "./pine-plank";
import { pineShield } from "./pine-shield";
import { porkAndMorelStew } from "./pork-and-morel-stew";
import { raiderCargoManifest } from "./raider-cargo-manifest";
import { raidersRing } from "./raiders-ring";
import { rawBearMeat } from "./raw-bear-meat";
import { rawBeef } from "./raw-beef";
import { rawBream } from "./raw-bream";
import { rawChicken } from "./raw-chicken";
import { rawCod } from "./raw-cod";
import { rawEldorm } from "./raw-eldorm";
import { rawFlounder } from "./raw-flounder";
import { rawHalibut } from "./raw-halibut";
import { rawHerring } from "./raw-herring";
import { rawIskarr } from "./raw-iskarr";
import { rawPike } from "./raw-pike";
import { rawPork } from "./raw-pork";
import { rawSalmon } from "./raw-salmon";
import { rawTrout } from "./raw-trout";
import { reinforcedBirchShield } from "./reinforced-birch-shield";
import { reinforcedElderwoodShield } from "./reinforced-elderwood-shield";
import { reinforcedIronwoodShield } from "./reinforced-ironwood-shield";
import { reinforcedOakShield } from "./reinforced-oak-shield";
import { reinforcedPineShield } from "./reinforced-pine-shield";
import { reinforcedWillowShield } from "./reinforced-willow-shield";
import { reinforcedYewShield } from "./reinforced-yew-shield";
import { rootOfYggdrasil } from "./root-of-yggdrasil";
import { rootwardensGrips } from "./rootwardens-grips";
import { runeFragment } from "./rune-fragment";
import { runicBlade } from "./runic-blade";
import { runicCore } from "./runic-core";
import { salmonAndKelp } from "./salmon-and-kelp";
import { saltWornLocket } from "./salt-worn-locket";
import { scorchedCitadelSeal } from "./scorched-citadel-seal";
import { seaLettuce } from "./sea-lettuce";
import { seafarersBoots } from "./seafarers-boots";
import { serpentsBane } from "./serpents-bane";
import { shieldOfTheWatch } from "./shield-of-the-watch";
import { silverOre } from "./silver-ore";
import { silverleaf } from "./silverleaf";
import { silversteelArrow } from "./silversteel-arrow";
import { silversteelBattleaxe } from "./silversteel-battleaxe";
import { silversteelBoots } from "./silversteel-boots";
import { silversteelFullHelm } from "./silversteel-full-helm";
import { silversteelGauntlets } from "./silversteel-gauntlets";
import { silversteelGreatBattleaxe } from "./silversteel-great-battleaxe";
import { silversteelGreatSword } from "./silversteel-great-sword";
import { silversteelHatchet } from "./silversteel-hatchet";
import { silversteelHelmet } from "./silversteel-helmet";
import { silversteelIngot } from "./silversteel-ingot";
import { silversteelLongSword } from "./silversteel-long-sword";
import { silversteelMailLeggings } from "./silversteel-mail-leggings";
import { silversteelMailShirt } from "./silversteel-mail-shirt";
import { silversteelPickaxe } from "./silversteel-pickaxe";
import { silversteelPlateCuirass } from "./silversteel-plate-cuirass";
import { silversteelPlateGreaves } from "./silversteel-plate-greaves";
import { silversteelSword } from "./silversteel-sword";
import { spiderSilk } from "./spider-silk";
import { spiritroot } from "./spiritroot";
import { steelArrow } from "./steel-arrow";
import { steelBattleaxe } from "./steel-battleaxe";
import { steelBoots } from "./steel-boots";
import { steelFullHelm } from "./steel-full-helm";
import { steelGauntlets } from "./steel-gauntlets";
import { steelGreatBattleaxe } from "./steel-great-battleaxe";
import { steelGreatSword } from "./steel-great-sword";
import { steelHatchet } from "./steel-hatchet";
import { steelHelmet } from "./steel-helmet";
import { steelIngot } from "./steel-ingot";
import { steelLongSword } from "./steel-long-sword";
import { steelMailLeggings } from "./steel-mail-leggings";
import { steelMailShirt } from "./steel-mail-shirt";
import { steelPickaxe } from "./steel-pickaxe";
import { steelPlateCuirass } from "./steel-plate-cuirass";
import { steelPlateGreaves } from "./steel-plate-greaves";
import { steelSword } from "./steel-sword";
import { stoneheartRing } from "./stoneheart-ring";
import { taintedFrostFang } from "./tainted-frost-fang";
import { trollHide } from "./troll-hide";
import { uncutAmethyst } from "./uncut-amethyst";
import { uncutEmberstone } from "./uncut-emberstone";
import { uncutEmerald } from "./uncut-emerald";
import { uncutGarnet } from "./uncut-garnet";
import { uncutHrimstone } from "./uncut-hrimstone";
import { uncutJasper } from "./uncut-jasper";
import { uncutRuby } from "./uncut-ruby";
import { uncutSapphire } from "./uncut-sapphire";
import { valerian } from "./valerian";
import { waterloggedRunestone } from "./waterlogged-runestone";
import { wheat } from "./wheat";
import { willowHandle } from "./willow-handle";
import { willowLog } from "./willow-log";
import { willowPlank } from "./willow-plank";
import { willowShield } from "./willow-shield";
import { winterCourtToken } from "./winter-court-token";
import { wolfFang } from "./wolf-fang";
import { wolfPelt } from "./wolf-pelt";
import { woodlandAmulet } from "./woodland-amulet";
import { worldbreaker } from "./worldbreaker";
import { wornHatchet } from "./worn-hatchet";
import { wornPickaxe } from "./worn-pickaxe";
import { yarrow } from "./yarrow";
import { yewHandle } from "./yew-handle";
import { yewLog } from "./yew-log";
import { yewPlank } from "./yew-plank";
import { yewShield } from "./yew-shield";
import { zincOre } from "./zinc-ore";

export const items = [
  ashcapHunterStew,
  beefStew,
  bilberryBread,
  blackbriarPie,
  chanterelleSoup,
  chickenFlatbread,
  cloudberryPie,
  coastalFishSoup,
  codChowder,
  cookedCod,
  cookedEldorm,
  cookedFlounder,
  cookedHalibut,
  cookedIskarr,
  cookedSalmon,
  cookedTrout,
  dulseFishBroth,
  eldormGrandFeast,
  halibutFeast,
  huldrasFeast,
  hunterStew,
  iskarrFeast,
  mooncapStew,
  porkAndMorelStew,
  salmonAndKelp,
  ancientAmulet,
  brassArrow,
  arrowShaft,
  ashcap,
  bearClaw,
  bearPelt,
  bilberries,
  birchLog,
  birchPlank,
  birchShield,
  blackIronBattleaxe,
  blackIronBoots,
  blackIronFullHelm,
  blackIronGauntlets,
  blackIronGreatBattleaxe,
  blackIronGreatSword,
  blackIronHelmet,
  blackIronIngot,
  blackIronLongSword,
  blackIronMailLeggings,
  blackIronMailShirt,
  blackIronOre,
  blackIronPlateCuirass,
  blackIronPlateGreaves,
  blackIronSword,
  blackbriarBerries,
  boarHide,
  boarTusk,
  bones,
  brassAxe,
  brassBattleaxe,
  brassBoots,
  brassFullHelm,
  brassGauntlets,
  brassGreatBattleaxe,
  brassGreatSword,
  brassHelmet,
  brassIngot,
  brassLongSword,
  brassMailLeggings,
  brassMailShirt,
  brassPlateCuirass,
  brassPlateGreaves,
  brassSword,
  bread,
  breamOnHeartbread,
  chanterelle,
  clothScraps,
  cloudberries,
  coal,
  cookedBearMeat,
  cookedBeef,
  cookedBream,
  cookedChicken,
  cookedElderberries,
  cookedHerring,
  cookedPike,
  cookedPork,
  copperOre,
  cowhide,
  dulse,
  elderberries,
  elderwoodLog,
  elderwoodPlank,
  elderwoodShield,
  embersteelBattleaxe,
  embersteelBoots,
  embersteelFullHelm,
  embersteelGauntlets,
  embersteelGreatBattleaxe,
  embersteelGreatSword,
  embersteelHelmet,
  embersteelIngot,
  embersteelLongSword,
  embersteelMailLeggings,
  embersteelMailShirt,
  embersteelOre,
  embersteelPlateCuirass,
  embersteelPlateGreaves,
  embersteelSword,
  feather,
  flour,
  frostsilverBattleaxe,
  frostsilverBoots,
  frostsilverFullHelm,
  frostsilverGauntlets,
  frostsilverGreatBattleaxe,
  frostsilverGreatSword,
  frostsilverHelmet,
  frostsilverIngot,
  frostsilverLongSword,
  frostsilverMailLeggings,
  frostsilverMailShirt,
  frostsilverOre,
  frostsilverPlateCuirass,
  frostsilverPlateGreaves,
  frostsilverSword,
  huldrasCrown,
  ironBattleaxe,
  ironBoots,
  ironFullHelm,
  ironGauntlets,
  ironGreatBattleaxe,
  ironGreatSword,
  ironHelmet,
  ironIngot,
  ironLongSword,
  ironMailLeggings,
  ironMailShirt,
  ironOre,
  ironPlateCuirass,
  ironPlateGreaves,
  ironSword,
  ironwoodLog,
  ironwoodPlank,
  ironwoodShield,
  kelp,
  leatherBoots,
  mooncap,
  morel,
  oakLog,
  oakPlank,
  oakShield,
  outlawSignetRing,
  pineLog,
  pinePlank,
  pineShield,
  rawBearMeat,
  rawBeef,
  rawBream,
  rawChicken,
  rawCod,
  rawEldorm,
  rawFlounder,
  rawHalibut,
  rawHerring,
  rawIskarr,
  rawPike,
  rawPork,
  rawSalmon,
  rawTrout,
  reinforcedBirchShield,
  reinforcedElderwoodShield,
  reinforcedIronwoodShield,
  reinforcedOakShield,
  reinforcedPineShield,
  reinforcedWillowShield,
  reinforcedYewShield,
  runeFragment,
  seaLettuce,
  silverOre,
  silversteelBattleaxe,
  silversteelBoots,
  silversteelFullHelm,
  silversteelGauntlets,
  silversteelGreatBattleaxe,
  silversteelGreatSword,
  silversteelHelmet,
  silversteelIngot,
  silversteelLongSword,
  silversteelMailLeggings,
  silversteelMailShirt,
  silversteelPlateCuirass,
  silversteelPlateGreaves,
  silversteelSword,
  steelBattleaxe,
  steelBoots,
  steelFullHelm,
  steelGauntlets,
  steelGreatBattleaxe,
  steelGreatSword,
  steelHelmet,
  steelIngot,
  steelLongSword,
  steelMailLeggings,
  steelMailShirt,
  steelPlateCuirass,
  steelPlateGreaves,
  steelSword,
  uncutRuby,
  uncutSapphire,
  wheat,
  willowLog,
  willowPlank,
  willowShield,
  wolfFang,
  wolfPelt,
  yewLog,
  yewPlank,
  yewShield,
  zincOre,
  spiderSilk,
  trollHide,
  runicCore,
  eternalEmber,
  raidersRing,
  drownedAmulet,
  frostboundRing,
  woodlandAmulet,
  jotunnBattleaxe,
  runicBlade,
  ashenGreatSword,
  infernalCuirass,
  mountainKingsGreatBattleaxe,
  stoneheartRing,
  heartOfWinter,
  frostboundGreatShield,
  worldbreaker,
  ashenKingsCuirass,
  uncutGarnet,
  uncutJasper,
  uncutEmerald,
  uncutAmethyst,
  uncutHrimstone,
  uncutEmberstone,
  yarrow,
  mugwort,
  valerian,
  silverleaf,
  moonwort,
  spiritroot,
  hrimleaf,
  emberbloom,
  rootOfYggdrasil,
  birchHandle,
  brassPickaxe,
  oldRod,
  wornHatchet,
  wornPickaxe,
  oakHandle,
  ironPickaxe,
  ironHatchet,
  willowHandle,
  steelPickaxe,
  steelHatchet,
  pineHandle,
  silversteelPickaxe,
  silversteelHatchet,
  yewHandle,
  blackIronPickaxe,
  blackIronHatchet,
  ironwoodHandle,
  frostsilverPickaxe,
  frostsilverHatchet,
  elderwoodHandle,
  embersteelPickaxe,
  embersteelHatchet,
  outlawDispatch,
  inscribedBarrowShard,
  winterCourtToken,
  missingMinersPendant,
  raiderCargoManifest,
  scorchedCitadelSeal,
  ironArrow,
  steelArrow,
  blackIronArrow,
  silversteelArrow,
  embersteelArrow,
  frostsilverArrow,
  serpentsBane,
  shieldOfTheWatch,
  taintedFrostFang,
  corruptedHeart,
  rootwardensGrips,
  amuletOfQuietRest,
  seafarersBoots,
  fragmentOfABurialRune,
  waterloggedRunestone,
  saltWornLocket,
] satisfies ItemDefinition[];
