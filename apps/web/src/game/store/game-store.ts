import type { GameSave } from "@glodvaka/domain";
import type {
  GameCommand,
  PlayerDefeatedEvent,
  SimulationResult,
} from "@glodvaka/engine";
import { createStore } from "zustand/vanilla";
import type { ActivitySource } from "@/analytics/events";
import type { OfflineReport } from "@/game";
import type { SaveRecoveryNotice } from "@/game/persistence/save-reconciliation.ts";

export type GameStatus = "loading" | "ready" | "error";

export interface GameState {
  readonly game: GameSave | null;
  readonly status: GameStatus;
  readonly runtimeError: string | null;
  readonly storageError: string | null;
  readonly commandError: string | null;
  readonly offlineReport: OfflineReport | null;
  readonly recoveryNotice: SaveRecoveryNotice | null;
  readonly deathNotice: PlayerDefeatedEvent | null;
}

export interface GameActions {
  dispatch(command: GameCommand, source?: ActivitySource): boolean;

  startActivity(nodeId: string, activityId: string): void;
  stopActivity(): void;
  travelTo(nodeId: string): void;

  dismissCommandError(): void;
  dismissOfflineReport(): void;
  dismissRecoveryNotice(): void;
  dismissDeathNotice(): void;
}

export type GameStore = GameState & GameActions;

export interface GameStoreDependencies {
  readonly now: () => number;
  readonly canExecute?: () => boolean;

  readonly execute: (
    game: GameSave,
    command: GameCommand,
    at: number,
  ) => SimulationResult;

  readonly onCommandExecuted?: (
    previous: GameSave,
    command: GameCommand,
    result: SimulationResult,
    source?: ActivitySource,
  ) => void;
}

export function createGameStore(
  dependencies: GameStoreDependencies,
  initialGame: GameSave | null = null,
) {
  return createStore<GameStore>()((set, get) => ({
    game: initialGame,
    status: initialGame ? "ready" : "loading",
    runtimeError: null,
    storageError: null,
    commandError: null,
    offlineReport: null,
    recoveryNotice: null,
    deathNotice: null,

    dispatch: (command, source): boolean => {
      if (dependencies.canExecute?.() === false) {
        return false;
      }

      const { game, status } = get();

      if (!game || status !== "ready") {
        return false;
      }

      let result: SimulationResult;
      try {
        const at = Math.max(dependencies.now(), game.lastSimulatedAt);
        result = dependencies.execute(game, command, at);

        const deathNotice = result.events.find(
          (event) => event.type === "PLAYER_DEFEATED",
        );

        set({
          game: result.state,
          commandError: null,
          ...(deathNotice ? { deathNotice } : {}),
        });
      } catch (error) {
        set({
          commandError:
            error instanceof Error
              ? error.message
              : "Unable to execute game command.",
        });

        return false;
      }

      dependencies.onCommandExecuted?.(game, command, result, source);

      return !result.events.some((event) => event.type === "PLAYER_DEFEATED");
    },

    startActivity: (nodeId, activityId) => {
      get().dispatch({
        type: "START_ACTIVITY",
        nodeId,
        activityId,
      });
    },
    stopActivity: () => get().dispatch({ type: "STOP_ACTIVITY" }),
    travelTo: (nodeId) => get().dispatch({ type: "TRAVEL", nodeId }),

    dismissCommandError: () => set({ commandError: null }),
    dismissOfflineReport: () => set({ offlineReport: null }),
    dismissRecoveryNotice: () => set({ recoveryNotice: null }),
    dismissDeathNotice: () => set({ deathNotice: null }),
  }));
}

export type GameStoreApi = ReturnType<typeof createGameStore>;
