import type { GameContent } from "@glodvaka/content";
import {
  availableInventorySlots,
  type CombatActivityDefinition,
  combatStyleDefinitions,
  DEFAULT_COMBAT_STYLE,
  type GameSave,
  type ItemQuantity,
  type MonsterDefinition,
  type WorldNodeDefinition,
} from "@glodvaka/domain";
import {
  consumeCombatFood,
  getEncounterFood,
  restockCombatFood,
} from "../combat/combat-food";
import { advanceEncounter, createEncounter } from "../combat/encounter";
import { defeatPlayer } from "../combat/player-defeat";
import { getPlayerCombatStats } from "../combat/player-stats";
import { guaranteedDrops } from "../loot/resolve-loot";
import { tryAddItems } from "../loot/store-loot";
import type { SimulationResult } from "../simulation-types";
import { collectLoot } from "./shared/activity-loot";
import {
  type ActivityRuntime,
  createActivityRuntime,
  createSimulationResult,
  recordActivityQuestProgress,
} from "./shared/activity-runtime";
import {
  bankInventoryOrBlock,
  clearCombatProgress,
  travelToBank,
} from "./shared/activity-session";
import { awardExperience } from "./shared/activity-summary";
import { remainingSimulationTime } from "./shared/activity-time";
import { simulateActivity } from "./shared/simulate-activity";

type CombatRuntime = ActivityRuntime<CombatActivityDefinition>;

export function simulateCombat(
  state: GameSave,
  content: GameContent,
  node: WorldNodeDefinition,
  activity: CombatActivityDefinition,
  until: number,
): SimulationResult {
  const runtime = createActivityRuntime(state, content, node, activity, until);
  const monster = content.monsters[activity.monsterId];
  if (!monster) throw new Error(`Unknown monster: ${activity.monsterId}`);
  const guaranteed = guaranteedDrops(monster.loot, content);
  simulateActivity(runtime, {
    advanceWork: (current) => advanceCombat(current, monster, guaranteed),
    prepareAfterBanking: restockCombatFood,
  });
  return createSimulationResult(state, runtime);
}

function advanceCombat(
  runtime: CombatRuntime,
  monster: MonsterDefinition,
  guaranteed: readonly ItemQuantity[],
): void {
  if (runtime.character.currentHitpoints <= 0) {
    defeatPlayer(runtime, monster);
    return;
  }

  const food = getEncounterFood(runtime);

  if (
    food &&
    food.quantity === 0 &&
    runtime.character.currentHitpoints <= food.autoEatThreshold
  ) {
    travelToBank(runtime);
    return;
  }

  if (!canStoreCombatLoot(runtime, guaranteed)) {
    bankInventoryOrBlock(runtime);
    return;
  }

  const encounter = advanceEncounter(
    {
      progress: runtime.session.combat ?? createEncounter(monster.combat),
      playerHitpoints: runtime.character.currentHitpoints,
      randomState: runtime.randomState,
    },
    getPlayerCombatStats(
      runtime.character,
      runtime.content.items,
      runtime.session.combatStyle ?? DEFAULT_COMBAT_STYLE,
    ),
    monster.combat,
    remainingSimulationTime(runtime),
    food,
  );

  runtime.cursor += encounter.consumedMs;
  runtime.randomState = encounter.randomState;

  runtime.character = {
    ...runtime.character,
    currentHitpoints: encounter.playerHitpoints,
  };

  runtime.session = {
    ...runtime.session,
    combat: encounter.progress,
  };

  consumeCombatFood(runtime, encounter.foodConsumed);

  switch (encounter.outcome) {
    case "ongoing":
      return;

    case "player-killed":
      defeatPlayer(runtime, monster);
      return;

    case "food-depleted":
      travelToBank(runtime);
      return;

    case "monster-killed":
      completeEncounter(runtime, monster);
      break;
  }

  const remainingFood = getEncounterFood(runtime);

  if (
    remainingFood &&
    remainingFood.quantity === 0 &&
    runtime.character.currentHitpoints <= remainingFood.autoEatThreshold
  ) {
    travelToBank(runtime);
    return;
  }

  if (!canStoreCombatLoot(runtime, guaranteed)) {
    bankInventoryOrBlock(runtime);
  }
}

function completeEncounter(
  runtime: CombatRuntime,
  monster: MonsterDefinition,
): void {
  runtime.summary.completedActions++;
  const items = collectLoot(runtime, monster.loot);
  recordActivityQuestProgress(runtime, items);
  awardCombatExperience(runtime, monster);
  runtime.session = clearCombatProgress(runtime.session);
}

function awardCombatExperience(
  runtime: CombatRuntime,
  monster: MonsterDefinition,
): void {
  const { maxHitpoints } = monster.combat;
  const style = runtime.session.combatStyle ?? DEFAULT_COMBAT_STYLE;
  const { skillId } = combatStyleDefinitions[style];
  awardExperience(runtime, skillId, maxHitpoints * 3);
  awardExperience(runtime, "constitution", maxHitpoints);
}

function canStoreCombatLoot(
  runtime: CombatRuntime,
  guaranteed: readonly ItemQuantity[],
): boolean {
  const { backpack } = runtime.character;
  if (guaranteed.length === 0) return availableInventorySlots(backpack) > 0;
  return tryAddItems(backpack, runtime.content, guaranteed) !== null;
}
