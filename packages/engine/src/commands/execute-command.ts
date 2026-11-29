import type { GameContent } from "@runemark/content";
import {
  type ActivityDefinition,
  type ActivitySession,
  type Character,
  equipItem,
  type GameSave,
  getUnmetSkillRequirements,
  unequipItem,
} from "@runemark/domain";
import { tryProduce } from "../activities/production-operations";
import { transitionToTravel } from "../activities/shared/activity-session";
import { resolveActivity } from "../activities/shared/resolve-activity";
import { findNearestBank, findShortestRoute } from "../navigation/find-route";
import { simulateGame } from "../simulation";
import type { GameCommand, SimulationResult } from "../simulation-types";

export function executeGameCommand(
  state: GameSave,
  content: GameContent,
  command: GameCommand,
  at: number,
): SimulationResult {
  const result = simulateGame(state, content, at);
  switch (command.type) {
    case "STOP_ACTIVITY":
      return updateActivity(result, null);
    case "START_ACTIVITY":
      return updateActivity(
        result,
        createActivitySession(
          result.state.character,
          content,
          command.nodeId,
          command.activityId,
        ),
      );
    case "EQUIP_ITEM":
      assertEquipmentChangeAllowed(result, content);
      return updateCharacter(
        result,
        equipItem(result.state.character, command.itemId, content.items),
      );

    case "UNEQUIP_ITEM":
      assertEquipmentChangeAllowed(result, content);
      return updateCharacter(
        result,
        unequipItem(result.state.character, command.slot, content.items),
      );
  }
}

function updateActivity(
  result: SimulationResult,
  session: ActivitySession | null,
): SimulationResult {
  return { ...result, state: { ...result.state, activeActivity: session } };
}

function createActivitySession(
  character: Character,
  content: GameContent,
  nodeId: string,
  activityId: string,
): ActivitySession {
  const { node, activity } = resolveActivity(content, nodeId, activityId);
  const unmetRequirements = getUnmetSkillRequirements(
    character.skills,
    activity.requirements,
  );
  if (unmetRequirements.length > 0) {
    throw new Error(`Skill requirements not met for ${activity.name}.`);
  }
  const requiresBank = requiresBankBeforeActivity(character, activity, content);
  const route = requiresBank
    ? findNearestBank(content, character.nodeId)
    : findShortestRoute(content, character.nodeId, node.id);
  if (route === null) throw new Error(`No accessible route for ${node.id}`);
  const session: ActivitySession = {
    nodeId: node.id,
    activityId: activity.id,
    status: "running",
    phase: "working",
    elapsedMs: 0,
    travel: null,
  };
  return transitionToTravel(
    session,
    requiresBank ? "travel-to-bank" : "travel-to-activity",
    route,
  );
}

function requiresBankBeforeActivity(
  character: Character,
  activity: ActivityDefinition,
  content: GameContent,
): boolean {
  switch (activity.kind) {
    case "gathering":
      return false;
    case "production":
      return tryProduce(character.backpack, activity, content) === null;
    case "combat":
      return character.currentHitpoints === 0;
  }
}

function updateCharacter(
  result: SimulationResult,
  character: Character,
): SimulationResult {
  return {
    ...result,
    state: {
      ...result.state,
      character,
    },
  };
}

function assertEquipmentChangeAllowed(
  result: SimulationResult,
  content: GameContent,
): void {
  const { character, activeActivity } = result.state;
  if (activeActivity?.status === "running") {
    throw new Error("Stop your current activity before changing equipment.");
  }

  const location = content.locations[character.nodeId];
  if (!location?.facilities?.includes("bank")) {
    throw new Error("You must be at a bank to change equipment.");
  }
}
