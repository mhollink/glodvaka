import { experienceForLevel, type GameSave } from "@glodvaka/domain";
import { describe, expect, it, vi } from "vitest";
import { createGameStore } from "@/game";
import { createOfflineReport } from "@/game/runtime/offline-report";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { createSimulationResult } from "@/test/fixtures/test-simulation";
import { subscribeToLevelUps } from "./level-up-observer";

function withMiningLevel(game: GameSave, level: number): GameSave {
  return {
    ...game,
    character: {
      ...game.character,
      skills: {
        ...game.character.skills,
        mining: experienceForLevel(level),
      },
    },
  };
}

function setup(initialGame: GameSave | null = createTestGame()) {
  const store = createGameStore(
    {
      now: () => TEST_TIMESTAMP,
      execute: (game) => createSimulationResult(game),
    },
    initialGame,
  );

  const celebrate = vi.fn();
  const isVisible = vi.fn(() => true);

  const unsubscribe = subscribeToLevelUps(store, celebrate, isVisible);

  return { store, celebrate, isVisible, unsubscribe };
}

describe("Level-up observer", () => {
  it("celebrates a newly gained level", () => {
    const { store, celebrate } = setup();

    store.setState({
      game: withMiningLevel(createTestGame(), 2),
    });

    expect(celebrate).toHaveBeenCalledExactlyOnceWith({
      mining: {
        previousLevel: 1,
        currentLevel: 2,
      },
    });
  });

  it("groups multiple gained levels", () => {
    const { store, celebrate } = setup();

    store.setState({
      game: withMiningLevel(createTestGame(), 5),
    });

    expect(celebrate).toHaveBeenCalledExactlyOnceWith({
      mining: {
        previousLevel: 1,
        currentLevel: 5,
      },
    });
  });

  it("does not celebrate experience without a level-up", () => {
    const { store, celebrate } = setup();
    const game = createTestGame();

    store.setState({
      game: {
        ...game,
        character: {
          ...game.character,
          skills: {
            ...game.character.skills,
            mining: experienceForLevel(2) - 1,
          },
        },
      },
    });

    expect(celebrate).not.toHaveBeenCalled();
  });

  it("does not celebrate loading an existing character", () => {
    const { store, celebrate } = setup(null);

    store.setState({
      status: "ready",
      game: withMiningLevel(createTestGame(), 50),
    });

    expect(celebrate).not.toHaveBeenCalled();
  });

  it("defers offline celebrations until dismissal", () => {
    const { store, celebrate } = setup(null);

    const previous = createTestGame();
    const current = withMiningLevel(previous, 5);

    const report = createOfflineReport(
      createSimulationResult(current, {
        experienceGained: {
          mining: experienceForLevel(5),
        },
      }),
      60_000,
      previous.character.skills,
    );

    expect(report).not.toBeNull();

    store.setState({
      status: "ready",
      game: current,
      offlineReport: report,
    });

    expect(celebrate).not.toHaveBeenCalled();

    store.getState().dismissOfflineReport();

    expect(celebrate).toHaveBeenCalledExactlyOnceWith({
      mining: {
        previousLevel: 1,
        currentLevel: 5,
      },
    });

    store.getState().dismissOfflineReport();

    expect(celebrate).toHaveBeenCalledTimes(1);
  });

  it("defers celebrations while the tab is hidden", () => {
    const { store, celebrate, isVisible } = setup();

    isVisible.mockReturnValue(false);

    store.setState({
      game: withMiningLevel(createTestGame(), 3),
    });

    expect(celebrate).not.toHaveBeenCalled();

    isVisible.mockReturnValue(true);

    store.setState({ storageError: null });

    expect(celebrate).toHaveBeenCalledTimes(1);
  });

  it("clears pending celebrations when resetting", () => {
    const { store, celebrate, isVisible } = setup();

    isVisible.mockReturnValue(false);

    store.setState({
      game: withMiningLevel(createTestGame(), 5),
    });

    store.setState({ status: "loading" });

    isVisible.mockReturnValue(true);

    store.setState({
      status: "ready",
      game: {
        ...createTestGame(),
        id: "new-save",
      },
    });

    expect(celebrate).not.toHaveBeenCalled();
  });

  it("stops observing after unsubscribe", () => {
    const { store, celebrate, unsubscribe } = setup();

    unsubscribe();

    store.setState({
      game: withMiningLevel(createTestGame(), 2),
    });

    expect(celebrate).not.toHaveBeenCalled();
  });
});
