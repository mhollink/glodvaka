import type { IconType } from "react-icons";
import {
  LuBackpack,
  LuBookOpen,
  LuChartNoAxesColumn,
  LuLandmark,
  LuMap,
  LuShield,
} from "react-icons/lu";

interface NavigationItem {
  readonly label: string;
  readonly mobileLabel: string;
  readonly to: string;
  readonly icon: IconType;
}

export const navigationItems: readonly NavigationItem[] = [
  {
    label: "Skills",
    mobileLabel: "Skills",
    to: "/skills",
    icon: LuChartNoAxesColumn,
  },
  {
    label: "World",
    mobileLabel: "World",
    to: "/world",
    icon: LuMap,
  },
  {
    label: "Inventory",
    mobileLabel: "Bag",
    to: "/inventory",
    icon: LuBackpack,
  },
  {
    label: "Equipment",
    mobileLabel: "Gear",
    to: "/equipment",
    icon: LuShield,
  },
  {
    label: "Bank",
    mobileLabel: "Bank",
    to: "/bank",
    icon: LuLandmark,
  },
  {
    label: "Journal",
    mobileLabel: "Journal",
    to: "/journal",
    icon: LuBookOpen,
  },
];
