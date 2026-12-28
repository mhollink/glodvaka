import { gameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { executeGameCommand } from "./commands/execute-command";
import { simulateGame } from "./simulation";
import type { GameCommand, SimulationResult } from "./simulation-types";

export {
  getEffectiveActivityDuration,
  getGatheringSpeedMultiplier,
  getToolSpeedMultiplier,
} from "./activities/gathering-speed";
export { isActivityAvailableAtNode } from "./activities/shared/resolve-activity";
export { getCombatFoodCapacity } from "./combat/combat-food";
export { getPlayerCombatStats } from "./combat/player-stats";
export { getEquipmentAccessError } from "./equipment/equipment-access";
export { BANKING_DURATION_MS } from "./logistics/config";
export { guaranteedDrops } from "./loot/resolve-loot";
export {
  type BackpackUpgradeOffer,
  getBackpackUpgradeOffer,
} from "./merchants/backpack-upgrades";
export { getMerchantAccessError } from "./merchants/merchant-access";
export {
  getItemBuyPrice,
  getItemSellPrice,
} from "./merchants/merchant-pricing";
export {
  findNearestBank,
  findShortestRoute,
  routeDuration,
} from "./navigation/find-route";
export {
  type AvailableDialogueChoice,
  getAvailableDialogueChoices,
} from "./npcs/dialogue-choices";
export {
  meetsRequirement,
  meetsRequirements,
} from "./progression/requirements";
export {
  getQuestObjectiveDisplayProgress,
  getTrackedObjectiveProgress,
} from "./quests/quest-objectives";
export {
  getQuestProgressSummary,
  type QuestProgressSummary,
} from "./quests/quest-progress-summary";
export { isQuestReady } from "./quests/quest-readiness";
export {
  getQuestStageProgress,
  type QuestStageProgress,
} from "./quests/quest-stages";
export { getQuestStatus } from "./quests/quest-status";
export type {
  ActivityBlockedEvent,
  GameCommand,
  GameEvent,
  PlayerDefeatedEvent,
  SimulationResult,
  SimulationSummary,
} from "./simulation-types";

export function advanceGame(state: GameSave, until: number): SimulationResult {
  return simulateGame(state, gameContent, until);
}

export function executeCommand(
  state: GameSave,
  command: GameCommand,
  at: number,
): SimulationResult {
  return executeGameCommand(state, gameContent, command, at);
}
