import type { ActivityDefinition } from "@glodvaka/domain";

/// Combat
import { fightBlackBear } from "./combat/fight-black-bear";
import { fightChicken } from "./combat/fight-chicken";
import { fightCow } from "./combat/fight-cow";
import { fightDraugar } from "./combat/fight-draugar";
import { fightGreyWolf } from "./combat/fight-grey-wolf";
import { fightOutlaw } from "./combat/fight-outlaw";
import { fightOutlawLeader } from "./combat/fight-outlaw-leader";
import { fightSkeleton } from "./combat/fight-skeleton";
import { fightWildBoar } from "./combat/fight-wild-boar";
import { fightZombie } from "./combat/fight-zombie";
/// Fishing
import { catchBream } from "./gathering/fishing/catch-bream";
import { catchHerring } from "./gathering/fishing/catch-herring";
import { catchPike } from "./gathering/fishing/catch-pike";
/// Foraging
import { gatherBilberries } from "./gathering/foraging/gather-bilberries";
import { gatherElderberries } from "./gathering/foraging/gather-elderberries";
import { gatherWheat } from "./gathering/foraging/gather-wheat";
import { mineBlackIron } from "./gathering/mining/mine-black-iron";
import { mineCoal } from "./gathering/mining/mine-coal";
/// Mining
import { mineCopper } from "./gathering/mining/mine-copper";
import { mineEmbersteel } from "./gathering/mining/mine-embersteel";
import { mineFrostsilver } from "./gathering/mining/mine-frostsilver";
import { mineIron } from "./gathering/mining/mine-iron";
import { mineSilverOre } from "./gathering/mining/mine-silver";
import { mineZinc } from "./gathering/mining/mine-zinc";
/// Woodcutting
import { chopBirch } from "./gathering/woodcutting/chop-birch";
import { chopElderwood } from "./gathering/woodcutting/chop-elderwood";
import { chopIronwood } from "./gathering/woodcutting/chop-ironwood";
import { chopOak } from "./gathering/woodcutting/chop-oak";
import { chopPine } from "./gathering/woodcutting/chop-pine";
import { chopWillow } from "./gathering/woodcutting/chop-willow";
import { chopYew } from "./gathering/woodcutting/chop-yew";
/// Cooking
import { bakeBread } from "./production/cooking/bake-bread";
import { cookBearMeat } from "./production/cooking/cook-bear-meat";
import { cookBeef } from "./production/cooking/cook-beef";
import { cookBream } from "./production/cooking/cook-bream";
import { cookChicken } from "./production/cooking/cook-chicken";
import { cookElderberries } from "./production/cooking/cook-elderberries";
import { cookHerring } from "./production/cooking/cook-herring";
import { cookPike } from "./production/cooking/cook-pike";
import { cookPork } from "./production/cooking/cook-pork";
import { millFlour } from "./production/cooking/mill-flour";
import { makeBrassIngots } from "./production/smithing/make-brass-ingots";
/// Smithing
import { smithBrassAxe } from "./production/smithing/smith-brass-axe";
import { smithBrassHelmet } from "./production/smithing/smith-brass-helmet";
import { smithBrassLongSword } from "./production/smithing/smith-brass-long-sword";
import { smithBrassMailShirt } from "./production/smithing/smith-brass-mail-shirt";
import { smithBrassSword } from "./production/smithing/smith-brass-sword";
/// Woodworking
import { craftArrowShafts } from "./production/woodworking/craft-arrow-shafts";
import { craftBirchShield } from "./production/woodworking/craft-birch-shield";
import { craftOakShield } from "./production/woodworking/craft-oak-shield";
import { craftReinforcedOakShield } from "./production/woodworking/craft-reinforced-oak-shield";
import { craftBirchPlank } from "./production/woodworking/make-birch-plank";
import { craftOakPlank } from "./production/woodworking/make-oak-plank";

export const activities = [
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
  gatherBilberries,
  gatherElderberries,
  gatherWheat,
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
  millFlour,
  makeBrassIngots,
  smithBrassAxe,
  smithBrassHelmet,
  smithBrassLongSword,
  smithBrassMailShirt,
  smithBrassSword,
  craftArrowShafts,
  craftBirchPlank,
  craftBirchShield,
  craftOakPlank,
  craftOakShield,
  craftReinforcedOakShield,
] satisfies ActivityDefinition[];
