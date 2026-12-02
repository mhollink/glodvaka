import type { GameSave } from "@glodvaka/domain";
import type { SimulationResult } from "@glodvaka/engine";
import type { SaveManager } from "@/game";
import type { SaveRecoveryNotice } from "@/game/persistence/save-reconciliation.ts";
import { createOfflineReport, type OfflineReport } from "./offline-report";

export interface InitializeGameDependencies {
  readonly now: () => number;

  readonly advance: (game: GameSave, until: number) => SimulationResult;

  readonly createInitialGame: () => GameSave;
}

export interface InitializedGame {
  readonly game: GameSave;
  readonly recoveryNotice: SaveRecoveryNotice | null;
  readonly offlineReport: OfflineReport | null;
  readonly catchUp?: {
    readonly previous: GameSave;
    readonly result: SimulationResult;
    readonly until: number;
  };
}

export async function initializeGame(
  saveManager: Pick<SaveManager, "load">,
  dependencies: InitializeGameDependencies,
): Promise<InitializedGame> {
  let recoveryNotice: SaveRecoveryNotice | null = null;

  const saved = await saveManager.load((notice) => {
    recoveryNotice = notice;
  });

  if (!saved) {
    return {
      game: dependencies.createInitialGame(),
      recoveryNotice: null,
      offlineReport: null,
    };
  }

  const until = Math.max(dependencies.now(), saved.lastSimulatedAt);
  const elapsedMs = until - saved.lastSimulatedAt;
  const result = dependencies.advance(saved, until);

  return {
    game: result.state,
    recoveryNotice,
    catchUp: { previous: saved, result, until },
    offlineReport: createOfflineReport(
      result,
      elapsedMs,
      saved.character.skills,
    ),
  };
}
