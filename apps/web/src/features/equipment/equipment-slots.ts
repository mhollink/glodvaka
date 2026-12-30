import type { EquipmentSlot } from "@glodvaka/domain";
import type { IconType } from "react-icons";
import {
  GiArrowFlights,
  GiBigDiamondRing,
  GiFishingPole,
  GiTrousers,
} from "react-icons/gi";
import {
  LuAxe,
  LuFootprints,
  LuGem,
  LuHand,
  LuHardHat,
  LuPickaxe,
  LuShield,
  LuShirt,
  LuSword,
} from "react-icons/lu";

interface SlotPresentation {
  readonly label: string;
  readonly icon: IconType;
}

export const equipmentSlots: Readonly<Record<EquipmentSlot, SlotPresentation>> =
  {
    head: {
      label: "Head",
      icon: LuHardHat,
    },
    chest: {
      label: "Chest",
      icon: LuShirt,
    },
    legs: {
      label: "Legs",
      icon: GiTrousers,
    },
    boots: {
      label: "Boots",
      icon: LuFootprints,
    },
    gloves: {
      label: "Gloves",
      icon: LuHand,
    },
    neck: {
      label: "Neck",
      icon: LuGem,
    },
    ring: {
      label: "Ring",
      icon: GiBigDiamondRing,
    },
    "main-hand": {
      label: "Main hand",
      icon: LuSword,
    },
    "off-hand": {
      label: "Off hand",
      icon: LuShield,
    },
    ammo: {
      label: "Ammo",
      icon: GiArrowFlights,
    },
    hatchet: {
      label: "Hatchet",
      icon: LuAxe,
    },
    pickaxe: {
      label: "Pickaxe",
      icon: LuPickaxe,
    },
    "fishing-rod": {
      label: "Fishing rod",
      icon: GiFishingPole,
    },
  };

export const equipmentSlotOrder: readonly EquipmentSlot[] = [
  "head",
  "neck",
  "main-hand",
  "chest",
  "off-hand",
  "gloves",
  "legs",
  "ring",
  "boots",
];

export const toolbeltSlotOrder: readonly EquipmentSlot[] = [
  "hatchet",
  "pickaxe",
  "fishing-rod",
];
