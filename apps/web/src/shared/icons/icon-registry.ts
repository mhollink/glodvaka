import type { IconType } from "react-icons";
import {
  GiAnimalHide,
  GiArrowFlights,
  GiBarbute,
  GiBerriesBowl,
  GiBestialFangs,
  GiBread,
  GiBroadsword,
  GiChainMail,
  GiClaw,
  GiGemNecklace,
  GiLeatherBoot,
  GiMetalBar,
  GiPowderBag,
  GiRing,
  GiRolledCloth,
  GiRoundShield,
  GiRuneStone,
  GiStonePile,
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
  gem: LuGem,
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

  // Equipment
  axe: LuAxe,
  sword: LuSword,
  "long-sword": GiBroadsword,
  arrow: GiArrowFlights,
  shield: GiRoundShield,
  helmet: GiBarbute,
  mail: GiChainMail,
  boots: GiLeatherBoot,

  // Jewelery and magical items
  amulet: GiGemNecklace,
  ring: GiRing,
  rune: GiRuneStone,

  // Skills
  anvil: LuAnvil,
  hammer: LuHammer,
  muscle: LuBicepsFlexed,
  pickaxe: LuPickaxe,
  heart: LuHeartPulse,
  "cooking-pot": LuCookingPot,
  sprout: LuSprout,
  swords: LuSwords,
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
