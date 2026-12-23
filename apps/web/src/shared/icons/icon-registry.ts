import type { IconType } from "react-icons";
import {
  GiAnimalHide,
  GiArrowFlights,
  GiBarbute,
  GiBattleAxe,
  GiBerriesBowl,
  GiBestialFangs,
  GiBread,
  GiBroadsword,
  GiCapeArmor,
  GiChainMail,
  GiChanterelles,
  GiClaw,
  GiClosedBarbute,
  GiFireAxe,
  GiFishingNet,
  GiFishingPole,
  GiGauntlet,
  GiGemNecklace,
  GiGemPendant,
  GiGreaves,
  GiLeatherBoot,
  GiLegArmor,
  GiMagicAxe,
  GiMetalBar,
  GiPowderBag,
  GiRing,
  GiRolledCloth,
  GiRoundShield,
  GiRuneStone,
  GiRuneSword,
  GiSaphir,
  GiShardSword,
  GiSharpAxe,
  GiShoulderArmor,
  GiStonePile,
  GiTwoHandedSword,
  GiVikingShield,
  GiWarPick,
  GiWoodBeam,
  GiWoodPile,
} from "react-icons/gi";
import {
  LuAnvil,
  LuAxe,
  LuBicepsFlexed,
  LuBone,
  LuCookingPot,
  LuDrumstick,
  LuFeather,
  LuFish,
  LuGem,
  LuGrape,
  LuHam,
  LuHammer,
  LuHeartPulse,
  LuLeafyGreen,
  LuPackage,
  LuPickaxe,
  LuSprout,
  LuSword,
  LuSwords,
  LuWheat,
} from "react-icons/lu";

const fallbackIcon = LuPackage;

const iconRegistry: Readonly<Record<string, IconType>> = {
  // Resources
  ore: GiStonePile,
  ingot: GiMetalBar,
  gem: GiSaphir,
  uncut: LuGem,
  log: GiWoodPile,
  plank: GiWoodBeam,
  cloth: GiRolledCloth,

  // Animal resources
  bone: LuBone,
  feather: LuFeather,
  claw: GiClaw,
  fang: GiBestialFangs,
  hide: GiAnimalHide,

  // Food and ingredients
  fish: LuFish,
  meat: LuHam,
  drumstick: LuDrumstick,
  berries: LuGrape,
  "berries-bowl": GiBerriesBowl,
  "leafy-green": LuLeafyGreen,
  wheat: LuWheat,
  flour: GiPowderBag,
  bread: GiBread,
  mushroom: GiChanterelles,

  // Equipment
  arrow: GiArrowFlights,
  battleaxe: GiBattleAxe,
  "great-battleaxe": GiSharpAxe,
  sword: LuSword,
  "long-sword": GiBroadsword,
  "great-sword": GiTwoHandedSword,
  shield: GiRoundShield,
  helm: GiBarbute,
  "full-helm": GiClosedBarbute,
  "mail-shirt": GiChainMail,
  "plate-body": GiShoulderArmor,
  "mail-legs": GiGreaves,
  "plate-legs": GiLegArmor,
  boots: GiLeatherBoot,
  gloves: GiGauntlet,

  // Special / Rare Equipment
  worldbreaker: GiShardSword,
  "runic-blade": GiRuneSword,
  "jotunn-axe": GiMagicAxe,
  "ashenking-armor": GiCapeArmor,
  wintersheart: GiGemPendant,
  "frostbound-shield": GiVikingShield,

  // Jewelery and magical items
  amulet: GiGemNecklace,
  ring: GiRing,
  rune: GiRuneStone,

  // Skills
  anvil: LuAnvil,
  hammer: LuHammer,
  muscle: LuBicepsFlexed,
  heart: LuHeartPulse,
  "cooking-pot": LuCookingPot,
  sprout: LuSprout,
  swords: LuSwords,
  mining: LuPickaxe,
  woodcutting: LuAxe,

  // Tools
  pickaxe: GiWarPick,
  hatchet: GiFireAxe,
  fishingRod: GiFishingPole,
  fishnet: GiFishingNet,
};

export function isRegisteredIcon(name: string): boolean {
  return Object.hasOwn(iconRegistry, name);
}

export function resolveIcon(name?: string): IconType {
  if (!name || !isRegisteredIcon(name)) {
    return fallbackIcon;
  }

  return iconRegistry[name] ?? fallbackIcon;
}
