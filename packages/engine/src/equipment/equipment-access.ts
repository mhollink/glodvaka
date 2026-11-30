import type { GameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";

export function getEquipmentAccessError(
  state: GameSave,
  content: GameContent,
): string | null {
  if (state.standaloneTravel || state.activeActivity?.status === "running") {
    return "Stop your current activity before changing equipment.";
  }

  const location = content.locations[state.character.nodeId];

  if (!location?.facilities?.includes("bank")) {
    return "You must be at a bank to change equipment.";
  }

  return null;
}
