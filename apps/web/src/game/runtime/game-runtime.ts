import type { GameSave } from "@glodvaka/domain";
import type { AnalyticsSink } from "@/analytics/events";
import { createRuntimeAnalytics } from "@/analytics/runtime-analytics";
import type { SaveManager } from "@/game";
import { createGameStore, type GameStoreDependencies } from "@/game";
import {
  type InitializeGameDependencies,
  initializeGame,
} from "./initialize-game";
import { createOfflineReport } from "./offline-report";

export interface GameRuntimeDependencies extends InitializeGameDependencies {
  readonly execute: GameStoreDependencies["execute"];
  readonly analytics?: AnalyticsSink;
  readonly saveManager: Pick<SaveManager, "load" | "save">;

  readonly beforeInitialize?: () => Promise<void>;
}

export function createGameRuntime(dependencies: GameRuntimeDependencies) {
  const { saveManager } = dependencies;
  const analytics = createRuntimeAnalytics(dependencies.analytics);

  let yielding = false;
  let resetting: Promise<void> | undefined;

  let initialization: Promise<void> | undefined;

  const store = createGameStore({
    now: dependencies.now,
    execute: dependencies.execute,
    canExecute: () => !yielding,

    onCommandExecuted: (previous, command, result, source) => {
      void save();
      analytics.command(previous, command, result, source);
    },
  });

  function initialize(): Promise<void> {
    initialization ??= initializeRuntime();

    return initialization;
  }

  async function initializeRuntime(runStartupCheck = true): Promise<void> {
    try {
      if (runStartupCheck) {
        await dependencies.beforeInitialize?.();
      }

      const initialized = await initializeGame(saveManager, dependencies);

      await persistSnapshot(initialized.game);

      store.setState({
        game: initialized.game,
        status: "ready",
        offlineReport: initialized.offlineReport,
        recoveryNotice: initialized.recoveryNotice,
        runtimeError: null,
        commandError: null,
        deathNotice: null,
      });
      if (initialized.catchUp) {
        const { previous, result, until } = initialized.catchUp;
        analytics.advance(previous, result, "load", until);
      }
    } catch (error) {
      store.setState({
        status: "error",
        runtimeError: errorMessage(error, "Unable to initialize the game."),
      });
    }
  }

  function tick(): void {
    advance(false);
  }

  function resume(): void {
    advance(true);
    void save();
  }

  function suspend(): void {
    tick();
    analytics.flush();
    void save();
  }

  function advance(reportOfflineProgress: boolean): void {
    if (yielding) return;

    const { game, status } = store.getState();

    if (!game || status !== "ready") return;

    try {
      const until = Math.max(dependencies.now(), game.lastSimulatedAt);

      if (until === game.lastSimulatedAt) return;

      const elapsedMs = until - game.lastSimulatedAt;

      const result = dependencies.advance(game, until);

      const offlineReport = reportOfflineProgress
        ? createOfflineReport(result, elapsedMs, game.character.skills)
        : null;

      const deathNotice = result.events.find(
        (event) => event.type === "PLAYER_DEFEATED",
      );

      store.setState({
        game: result.state,

        ...(offlineReport ? { offlineReport } : {}),

        ...(deathNotice && !offlineReport ? { deathNotice } : {}),
      });

      analytics.advance(
        game,
        result,
        reportOfflineProgress ? "resume" : undefined,
        until,
      );

      if (deathNotice && !reportOfflineProgress) {
        void save();
      }
    } catch (error) {
      store.setState({
        status: "error",
        runtimeError: errorMessage(error, "Unable to advance the game."),
      });
    }
  }

  async function save(): Promise<void> {
    if (yielding) return;

    const { game, status } = store.getState();

    if (!game || status !== "ready") return;

    await persistSnapshot(game);
  }

  async function persistSnapshot(game: GameSave): Promise<void> {
    try {
      await saveManager.save(game);

      store.setState({
        storageError: null,
      });
    } catch (error) {
      store.setState({
        storageError: errorMessage(error, "Unable to save the game."),
      });
    }
  }

  function reset(): Promise<void> {
    if (yielding) {
      return Promise.resolve();
    }

    if (resetting) {
      return resetting;
    }

    resetting = resetRuntime().finally(() => {
      resetting = undefined;
    });

    return resetting;
  }

  async function resetRuntime(): Promise<void> {
    if (store.getState().status === "loading") {
      return;
    }

    analytics.flush();
    store.setState({
      status: "loading",
      runtimeError: null,
      deathNotice: null,
    });

    try {
      const game = dependencies.createInitialGame();

      await saveManager.save(game);

      store.setState({
        game,
        status: "ready",
        offlineReport: null,
        recoveryNotice: null,
        runtimeError: null,
        storageError: null,
        commandError: null,
        deathNotice: null,
      });
    } catch (error) {
      store.setState({
        status: "error",
        runtimeError: errorMessage(error, "Unable to reset the game."),
      });
    }
  }

  async function reloadFromSave(
    replaceSave: () => Promise<boolean>,
  ): Promise<boolean> {
    if (yielding || resetting) {
      throw new Error("The runtime is currently busy.");
    }

    const { game, status } = store.getState();

    if (!game || status !== "ready") {
      throw new Error("Game is not ready.");
    }

    yielding = true;

    try {
      analytics.flush();

      // The save manager serializes writes, including earlier queued saves.
      await saveManager.save(game);

      if (!(await replaceSave())) {
        return false;
      }

      store.setState({
        status: "loading",
        runtimeError: null,
        commandError: null,
        deathNotice: null,
      });

      await initializeRuntime(false);

      const state = store.getState();

      if (state.status !== "ready" || state.storageError) {
        throw new Error("Unable to initialize the restored game.");
      }

      return true;
    } finally {
      yielding = false;
    }
  }

  async function prepareHandover(): Promise<void> {
    if (yielding) {
      throw new Error("Runtime handover already in progress.");
    }

    yielding = true;

    try {
      await initialize();
      await resetting;

      const { game, status } = store.getState();

      if (!game || status !== "ready") {
        throw new Error("Game is not ready for handover.");
      }

      analytics.flush();
      await saveManager.save(game);
    } catch (error) {
      yielding = false;
      throw error;
    }
  }

  return {
    store,
    initialize,
    tick,
    resume,
    suspend,
    save,
    reset,
    prepareHandover,
    reloadFromSave,
  };
}

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export type GameRuntime = ReturnType<typeof createGameRuntime>;
