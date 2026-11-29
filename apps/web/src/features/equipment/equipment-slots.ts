import type { EquipmentSlot } from "@runemark/domain";
import type { IconType } from "react-icons";
import { GiTrousers } from "react-icons/gi";
import {
  LuCircle,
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
      icon: LuCircle,
    },
    "main-hand": {
      label: "Main hand",
      icon: LuSword,
    },
    "off-hand": {
      label: "Off hand",
      icon: LuShield,
    },
    tool: {
      label: "Tool",
      icon: LuPickaxe,
    },
  };

export const equipmentSlotOrder: readonly EquipmentSlot[] = [
  "neck",
  "head",
  "ring",
  "main-hand",
  "chest",
  "off-hand",
  "gloves",
  "legs",
  "tool",
  "boots",
];
