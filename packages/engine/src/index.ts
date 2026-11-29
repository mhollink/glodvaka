import { gameContent } from "@runemark/content";
import type { GameSave } from "@runemark/domain";
import { executeGameCommand } from "./commands/execute-command";
import { simulateGame } from "./simulation";
import type { GameCommand, SimulationResult } from "./simulation-types";

export { isActivityAvailableAtNode } from "./activities/shared/resolve-activity";
export { getPlayerCombatStats } from "./combat/player-stats";
export { BANKING_DURATION_MS } from "./logistics/config";
export { guaranteedDrops } from "./loot/resolve-loot";
export type {
  GameCommand,
  GameEvent,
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
export { getEquipmentAccessError } from "./equipment/equipment-access";
export {
  findNearestBank,
  findShortestRoute,
  routeDuration,
} from "./navigation/find-route";
