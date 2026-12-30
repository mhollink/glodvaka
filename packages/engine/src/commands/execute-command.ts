import type { GameContent } from "@glodvaka/content";
import {
  type ActivityDefinition,
  type ActivitySession,
  type Character,
  type CombatFoodConfiguration,
  type CombatStyle,
  countInventoryItem,
  DEFAULT_COMBAT_STYLE,
  type Equipment,
  type EquipmentTransfer,
  equipItemAtBank,
  type GameSave,
  getUnmetSkillRequirements,
  type ItemDefinition,
  isCombatStyle,
  type ToolType,
  unequipItemAtBank,
} from "@glodvaka/domain";
import { tryProduce } from "../activities/production-operations";
import { transitionToTravel } from "../activities/shared/activity-session";
import { resolveActivity } from "../activities/shared/resolve-activity";
import { validateCombatFood } from "../combat/combat-food";
import { getEquipmentAccessError } from "../equipment/equipment-access";
import { buyBackpackUpgrade } from "../merchants/backpack-upgrades";
import { buyItem, sellItem } from "../merchants/merchant-transactions";
import { findNearestBank, findShortestRoute } from "../navigation/find-route";
import { createTravelSession } from "../navigation/standalone-travel";
import { interactWithNpc } from "../npcs/npc-interaction";
import { simulateGame } from "../simulation";
import type { GameCommand, SimulationResult } from "../simulation-types";

export function executeGameCommand(
  state: GameSave,
  content: GameContent,
  command: GameCommand,
  at: number,
): SimulationResult {
  const result = simulateGame(state, content, at);

  if (result.events.some((event) => event.type === "PLAYER_DEFEATED")) {
    return result;
  }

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
          command.food,
          command.combatStyle,
        ),
      );

    case "TRAVEL":
      return startTravel(result, content, command.nodeId);

    case "INTERACT_WITH_NPC":
      return {
        ...result,
        state: interactWithNpc(result.state, content, command),
      };

    case "BUY_BACKPACK_UPGRADE":
      return {
        ...result,
        state: buyBackpackUpgrade(
          result.state,
          content,
          command.merchantId,
          command.capacity,
        ),
      };

    case "BUY_ITEM":
    case "SELL_ITEM": {
      const trade = command.type === "BUY_ITEM" ? buyItem : sellItem;
      return {
        ...result,
        state: trade(
          result.state,
          content,
          command.merchantId,
          command.itemId,
          command.quantity,
        ),
      };
    }

    case "EQUIP_ITEM":
      assertEquipmentChangeAllowed(result, content);

      return updateEquipment(
        result,
        equipItemAtBank(
          result.state.character,
          result.state.bank,
          command.itemId,
          content.items,
          command.source,
        ),
      );

    case "UNEQUIP_ITEM":
      assertEquipmentChangeAllowed(result, content);

      return updateEquipment(
        result,
        unequipItemAtBank(
          result.state.character,
          result.state.bank,
          command.slot,
        ),
      );
  }
}

function updateActivity(
  result: SimulationResult,
  session: ActivitySession | null,
): SimulationResult {
  const { standaloneTravel: _travel, ...state } = result.state;

  return {
    ...result,
    state: {
      ...state,
      activeActivity: session,
    },
  };
}

function getUnmetToolRequirements(
  equipment: Equipment,
  requiredTool: ToolType | undefined,
  items: Record<string, ItemDefinition>,
): ToolType | null {
  if (!requiredTool) return null;

  const toolId = equipment[requiredTool];
  if (!toolId) return requiredTool;

  const tool = items[toolId];
  if (!tool) return requiredTool;

  const isTool = tool.equipment?.kind === "tool";
  const correctTool = tool.equipment?.slot === requiredTool;
  if (!isTool || !correctTool) return requiredTool;

  return null;
}

function createActivitySession(
  character: Character,
  content: GameContent,
  nodeId: string,
  activityId: string,
  food?: CombatFoodConfiguration,
  combatStyle?: CombatStyle,
): ActivitySession {
  const { node, activity } = resolveActivity(content, nodeId, activityId);
  const unmetSkillRequirements = getUnmetSkillRequirements(
    character.skills,
    activity.requirements,
  );
  if (unmetSkillRequirements.length > 0) {
    throw new Error(`Skill requirements not met for ${activity.name}.`);
  }
  const unmetToolRequirement = getUnmetToolRequirements(
    character.equipment,
    activity.requiredTool,
    content.items,
  );
  if (unmetToolRequirement) {
    throw new Error(
      `Activity ${activity.name} requires an equipped ${unmetToolRequirement}.`,
    );
  }

  if (food) {
    if (activity.kind !== "combat") {
      throw new Error("Food can only be configured for combat activities.");
    }

    validateCombatFood(character, activity, food, content);
  }
  if (combatStyle !== undefined) {
    if (activity.kind !== "combat") {
      throw new Error("Combat styles can only be used for combat activities.");
    }

    if (!isCombatStyle(combatStyle)) {
      throw new Error("Invalid combat style.");
    }
  }
  const requiresBank = requiresBankBeforeActivity(
    character,
    activity,
    content,
    food,
  );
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
    ...(food ? { food } : {}),
    ...(activity.kind === "combat"
      ? { combatStyle: combatStyle ?? DEFAULT_COMBAT_STYLE }
      : {}),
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
  food?: CombatFoodConfiguration,
): boolean {
  switch (activity.kind) {
    case "gathering":
      return false;
    case "production":
      return tryProduce(character.backpack, activity, content) === null;
    case "combat":
      return (
        character.currentHitpoints === 0 ||
        (food !== undefined &&
          countInventoryItem(character.backpack, food.itemId) !== food.quantity)
      );
  }
}

function startTravel(
  result: SimulationResult,
  content: GameContent,
  destinationId: string,
): SimulationResult {
  const { character, standaloneTravel } = result.state;

  if (standaloneTravel?.destinationId === destinationId) {
    return result;
  }

  const travel = createTravelSession(content, character.nodeId, destinationId);

  if (!travel) return result;

  return {
    ...result,
    state: {
      ...result.state,
      activeActivity: null,
      standaloneTravel: travel,
    },
  };
}

function updateEquipment(
  result: SimulationResult,
  transfer: EquipmentTransfer,
): SimulationResult {
  return {
    ...result,
    state: {
      ...result.state,
      character: transfer.character,
      bank: transfer.bank,
    },
  };
}

function assertEquipmentChangeAllowed(
  result: SimulationResult,
  content: GameContent,
): void {
  const error = getEquipmentAccessError(result.state, content);

  if (error) {
    throw new Error(error);
  }
}
