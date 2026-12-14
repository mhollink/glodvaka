import type { GameContent } from "@glodvaka/content";
import type { GameSave, MerchantDefinition } from "@glodvaka/domain";
import { meetsRequirements } from "../progression/requirements";

export function getMerchantAccessError(
  state: GameSave,
  content: GameContent,
  merchant: MerchantDefinition,
): string | null {
  const npc = Object.hasOwn(content.npcs, merchant.npcId)
    ? content.npcs[merchant.npcId]
    : undefined;
  if (!npc) return `Unknown NPC: ${merchant.npcId}`;

  const isTraveling =
    state.standaloneTravel !== undefined ||
    (state.activeActivity?.status === "running" &&
      state.activeActivity.travel !== null);
  if (state.character.nodeId !== npc.nodeId || isTraveling) {
    return `You must be present to trade with ${npc.name}.`;
  }
  if (!meetsRequirements(state, merchant.requirements, content)) {
    return "Merchant requirements are not met.";
  }
  return null;
}
