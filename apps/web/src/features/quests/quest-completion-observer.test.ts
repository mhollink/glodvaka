import type { GameSave, QuestProgression } from "@glodvaka/domain";
import { describe, expect, it, vi } from "vitest";
import { createGameStore } from "@/game";
import { createTestGame, TEST_TIMESTAMP } from "@/test/fixtures/test-game";
import { createSimulationResult } from "@/test/fixtures/test-simulation";
import { subscribeToQuestNotifications } from "./quest-completion-observer";

const active = {
  status: "active",
  startedAt: TEST_TIMESTAMP,
  objectiveProgress: {},
} as const;
const completed = {
  ...active,
  status: "completed",
  completedAt: TEST_TIMESTAMP + 1000,
} as const;

function withQuests(quests: QuestProgression): GameSave {
  return { ...createTestGame(), quests };
}

function setup(initial: GameSave | null = withQuests({ hearth: active })) {
  const store = createGameStore(
    {
      now: () => TEST_TIMESTAMP,
      execute: (game) => createSimulationResult(game),
    },
    initial,
  );
  const announce = vi.fn();
  const reset = vi.fn();
  const unsubscribe = subscribeToQuestNotifications(store, announce, reset);
  return { store, announce, reset, unsubscribe };
}

describe("Quest notification observer", () => {
  it("announces a new completion once", () => {
    const { store, announce } = setup();
    const game = withQuests({ hearth: completed });
    store.setState({ game });
    store.setState({ game: { ...game, quests: { ...game.quests } } });
    store.setState({ storageError: null });

    expect(announce).toHaveBeenCalledExactlyOnceWith([
      { questId: "hearth", kind: "completed" },
    ]);
  });

  it("announces acceptance once, without repeating on objective progress", () => {
    const { store, announce } = setup(withQuests({}));
    store.setState({ game: withQuests({ hearth: active }) });
    store.setState({
      game: withQuests({
        hearth: { ...active, objectiveProgress: { bread: 30 } },
      }),
    });
    expect(announce).toHaveBeenCalledExactlyOnceWith([
      { questId: "hearth", kind: "started" },
    ]);
  });

  it("includes every newly completed quest in the same update", () => {
    const { store, announce } = setup(
      withQuests({ hearth: active, tools: active, old: completed }),
    );
    store.setState({
      game: withQuests({ hearth: completed, tools: completed, old: completed }),
    });
    expect(announce).toHaveBeenCalledExactlyOnceWith([
      { questId: "hearth", kind: "completed" },
      { questId: "tools", kind: "completed" },
    ]);
  });

  it("does not replay started or completed quests on subscription or load", () => {
    const initial = setup(withQuests({ hearth: completed, tools: active }));
    expect(initial.announce).not.toHaveBeenCalled();
    const { store, announce } = setup(null);
    store.setState({
      status: "ready",
      game: withQuests({ hearth: completed, tools: active }),
    });
    expect(announce).not.toHaveBeenCalled();
  });

  it("announces starting and finishing a quest in transition order", () => {
    const { store, announce } = setup(withQuests({}));
    store.setState({ game: withQuests({ hearth: active }) });
    store.setState({ game: withQuests({ hearth: completed }) });
    expect(announce.mock.calls).toEqual([
      [[{ questId: "hearth", kind: "started" }]],
      [[{ questId: "hearth", kind: "completed" }]],
    ]);
  });

  it("announces completion only when acceptance and completion occur together", () => {
    const { store, announce } = setup(withQuests({}));
    store.setState({ game: withQuests({ hearth: completed }) });
    expect(announce).toHaveBeenCalledExactlyOnceWith([
      { questId: "hearth", kind: "completed" },
    ]);
  });

  it("clears announcements on reset and when the save changes", () => {
    const { store, announce, reset } = setup();
    store.setState({ game: withQuests({ hearth: completed }) });
    expect(announce).toHaveBeenCalledTimes(1);
    store.setState({ status: "loading" });
    expect(reset).toHaveBeenCalledTimes(1);
    store.setState({ status: "ready", game: withQuests({}) });
    store.setState({
      game: { ...withQuests({ hearth: completed }), id: "another-save" },
    });
    expect(reset).toHaveBeenCalledTimes(3);
    expect(announce).toHaveBeenCalledTimes(1);
  });

  it("stops observing after unsubscribe", () => {
    const { store, announce, unsubscribe } = setup();
    unsubscribe();
    store.setState({ game: withQuests({ hearth: completed }) });
    expect(announce).not.toHaveBeenCalled();
  });
});
