import type { IconType } from "react-icons";
import { LuHouse, LuMapPin, LuSwords, LuTrees } from "react-icons/lu";
import type { WorldNodeKind } from "./world-model";

interface NodePresentation {
  readonly icon: IconType;
  readonly color: string;
  readonly label: string;
}

export const nodePresentation: Readonly<
  Record<WorldNodeKind, NodePresentation>
> = {
  settlement: {
    icon: LuHouse,
    color: "#D5AC70",
    label: "Settlement",
  },
  gathering: {
    icon: LuTrees,
    color: "#83BA91",
    label: "Gathering site",
  },
  combat: {
    icon: LuSwords,
    color: "#D48080",
    label: "Combat site",
  },
  mixed: {
    icon: LuMapPin,
    color: "#A4B1C2",
    label: "Mixed activity site",
  },
  site: {
    icon: LuMapPin,
    color: "#A4B1C2",
    label: "Activity site",
  },
};
