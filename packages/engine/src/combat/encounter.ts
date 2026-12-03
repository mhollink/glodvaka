import type { CombatProgress, CombatStats } from "@glodvaka/domain";
import { autoEat } from "./auto-eat";
import { resolveAttack } from "./resolve-attack";

export interface EncounterState {
  readonly progress: CombatProgress;
  readonly playerHitpoints: number;
  readonly randomState: number;
}

export interface EncounterFood {
  readonly quantity: number;
  readonly heals: number;
  readonly autoEatThreshold: number;
}

export type CombatOutcome =
  | "ongoing"
  | "monster-killed"
  | "player-killed"
  | "food-depleted";

export interface EncounterResult extends EncounterState {
  readonly consumedMs: number;
  readonly foodConsumed: number;
  readonly outcome: CombatOutcome;
}

export function createEncounter(monster: CombatStats): CombatProgress {
  return {
    monsterHitpoints: monster.maxHitpoints,
    playerAttackElapsedMs: 0,
    monsterAttackElapsedMs: 0,
  };
}

export function advanceEncounter(
  state: EncounterState,
  player: CombatStats,
  monster: CombatStats,
  availableMs: number,
  food?: EncounterFood,
): EncounterResult {
  if (!Number.isSafeInteger(availableMs) || availableMs < 0) {
    throw new RangeError("Invalid encounter duration");
  }

  assertAttackTiming(
    player.attackIntervalMs,
    state.progress.playerAttackElapsedMs,
  );

  assertAttackTiming(
    monster.attackIntervalMs,
    state.progress.monsterAttackElapsedMs,
  );

  if (
    food &&
    (!Number.isSafeInteger(food.quantity) ||
      food.quantity < 0 ||
      !Number.isSafeInteger(food.heals) ||
      food.heals <= 0 ||
      !Number.isSafeInteger(food.autoEatThreshold) ||
      food.autoEatThreshold < 1 ||
      food.autoEatThreshold >= player.maxHitpoints)
  ) {
    throw new RangeError("Invalid encounter food configuration");
  }

  let remainingMs = availableMs;
  let playerHitpoints = state.playerHitpoints;
  let randomState = state.randomState;
  let foodConsumed = 0;

  let { monsterHitpoints, playerAttackElapsedMs, monsterAttackElapsedMs } =
    state.progress;

  function foodDepleted(): boolean {
    return (
      food !== undefined &&
      foodConsumed >= food.quantity &&
      playerHitpoints <= food.autoEatThreshold
    );
  }

  function eatIfNeeded(): void {
    if (!food) return;

    const result = autoEat(
      playerHitpoints,
      player.maxHitpoints,
      food.autoEatThreshold,
      food.heals,
      food.quantity - foodConsumed,
    );

    playerHitpoints = result.hitpoints;
    foodConsumed += result.consumed;
  }

  if (remainingMs > 0 && monsterHitpoints > 0) {
    eatIfNeeded();
  }

  while (
    remainingMs > 0 &&
    playerHitpoints > 0 &&
    monsterHitpoints > 0 &&
    !foodDepleted()
  ) {
    const playerRemaining = player.attackIntervalMs - playerAttackElapsedMs;

    const monsterRemaining = monster.attackIntervalMs - monsterAttackElapsedMs;

    const advance = Math.min(remainingMs, playerRemaining, monsterRemaining);

    remainingMs -= advance;
    playerAttackElapsedMs += advance;
    monsterAttackElapsedMs += advance;

    // Player retains priority on simultaneous attacks.
    if (playerAttackElapsedMs >= player.attackIntervalMs) {
      const attack = applyAttack(
        player,
        monster,
        monsterHitpoints,
        randomState,
      );

      randomState = attack.randomState;
      playerAttackElapsedMs = 0;
      monsterHitpoints = attack.hitpoints;
    }

    if (monsterHitpoints === 0) {
      break;
    }

    if (monsterAttackElapsedMs >= monster.attackIntervalMs) {
      const attack = applyAttack(monster, player, playerHitpoints, randomState);

      randomState = attack.randomState;
      monsterAttackElapsedMs = 0;
      playerHitpoints = attack.hitpoints;

      eatIfNeeded();
    }
  }

  const outcome = determineOutcome(playerHitpoints, monsterHitpoints);

  return {
    consumedMs: availableMs - remainingMs,
    playerHitpoints,
    randomState,
    foodConsumed,
    progress: {
      monsterHitpoints,
      playerAttackElapsedMs,
      monsterAttackElapsedMs,
    },
    outcome:
      outcome === "ongoing" && foodDepleted() ? "food-depleted" : outcome,
  };
}

function assertAttackTiming(intervalMs: number, elapsedMs: number): void {
  if (
    !Number.isSafeInteger(intervalMs) ||
    intervalMs <= 0 ||
    !Number.isSafeInteger(elapsedMs) ||
    elapsedMs < 0 ||
    elapsedMs >= intervalMs
  ) {
    throw new RangeError("Invalid attack timing");
  }
}

function applyAttack(
  attacker: CombatStats,
  defender: CombatStats,
  targetHitpoints: number,
  randomState: number,
): { hitpoints: number; randomState: number } {
  const attack = resolveAttack(attacker, defender, randomState);
  return {
    hitpoints: Math.max(0, targetHitpoints - attack.damage),
    randomState: attack.randomState,
  };
}

function determineOutcome(
  playerHitpoints: number,
  monsterHitpoints: number,
): CombatOutcome {
  if (playerHitpoints === 0) return "player-killed";
  if (monsterHitpoints === 0) return "monster-killed";
  return "ongoing";
}
