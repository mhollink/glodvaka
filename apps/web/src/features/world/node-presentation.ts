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
    color: "#C9A46B",
    label: "Settlement",
  },
  gathering: {
    icon: LuTrees,
    color: "#89B88B",
    label: "Gathering site",
  },
  combat: {
    icon: LuSwords,
    color: "#DC7874",
    label: "Combat site",
  },
  mixed: {
    icon: LuMapPin,
    color: "#B5A89A",
    label: "Mixed activity site",
  },
  site: {
    icon: LuMapPin,
    color: "#B5A89A",
    label: "Activity site",
  },
};
