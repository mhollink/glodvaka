import type { GameContent } from "@glodvaka/content";
import {
  type ActivitySession,
  type Character,
  type CombatActivityDefinition,
  type CombatStats,
  combatStyleDefinitions,
  countInventoryItem,
  DEFAULT_COMBAT_STYLE,
} from "@glodvaka/domain";
import { getPlayerCombatStats } from "@glodvaka/engine";

export interface AttackTimer {
  readonly intervalMs: number;
  readonly remainingMs: number;
  readonly progress: number;
}

export interface CombatantPresentation {
  readonly name: string;
  readonly hitpoints: number;
  readonly stats: CombatStats;
  readonly attack: AttackTimer;
}

export interface CombatFoodPresentation {
  readonly itemId: string;
  readonly name: string;
  readonly quantity: number;
  readonly targetQuantity: number;
  readonly autoEatThreshold: number;
  readonly heals: number;
}

export interface CombatEncounterPresentation {
  readonly player: CombatantPresentation;
  readonly monster: CombatantPresentation;
  readonly styleName: string;
  readonly food: CombatFoodPresentation | null;
  readonly preparing: boolean;
}

export function getAttackTimer(
  elapsedMs: number,
  intervalMs: number,
): AttackTimer {
  const elapsed = Math.max(0, Math.min(intervalMs, elapsedMs));

  return {
    intervalMs,
    remainingMs: intervalMs - elapsed,
    progress: intervalMs > 0 ? (elapsed / intervalMs) * 100 : 0,
  };
}

export function getCombatEncounterPresentation(
  character: Character,
  session: ActivitySession,
  activity: CombatActivityDefinition,
  content: GameContent,
): CombatEncounterPresentation | null {
  if (session.status !== "running" || session.phase !== "working") {
    return null;
  }

  const monster = content.monsters[activity.monsterId];

  if (!monster) return null;

  const style = session.combatStyle ?? DEFAULT_COMBAT_STYLE;

  const playerStats = getPlayerCombatStats(character, content.items, style);

  const encounter = session.combat;

  const foodItem = session.food
    ? content.items[session.food.itemId]
    : undefined;

  const food =
    session.food && foodItem?.consumable?.kind === "food"
      ? {
          itemId: foodItem.id,
          name: foodItem.name,
          quantity: countInventoryItem(character.backpack, foodItem.id),
          targetQuantity: session.food.quantity,
          autoEatThreshold: session.food.autoEatThreshold,
          heals: foodItem.consumable.heals,
        }
      : null;

  return {
    styleName: combatStyleDefinitions[style].name,
    food,
    preparing: encounter === undefined,

    player: {
      name: character.name,
      hitpoints: character.currentHitpoints,
      stats: playerStats,
      attack: getAttackTimer(
        encounter?.playerAttackElapsedMs ?? 0,
        playerStats.attackIntervalMs,
      ),
    },

    monster: {
      name: monster.name,
      hitpoints: encounter?.monsterHitpoints ?? monster.combat.maxHitpoints,
      stats: monster.combat,
      attack: getAttackTimer(
        encounter?.monsterAttackElapsedMs ?? 0,
        monster.combat.attackIntervalMs,
      ),
    },
  };
}
