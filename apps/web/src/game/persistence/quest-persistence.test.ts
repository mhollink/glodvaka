import { describe, expect, it } from "vitest";
import { testContent } from "@/test/fixtures/test-content";
import { createTestGame } from "@/test/fixtures/test-game";
import { createInMemorySaveRepository } from "./in-memory-save-repository";
import { createSaveManager } from "./save-manager";
import { reconcileGameSave } from "./save-reconciliation";
import { isGameSave } from "./save-validation";

describe("Quest persistence", () => {
  it("initializes the quest registry without losing legacy flags", () => {
    const { quests: _quests, ...old } = createTestGame();
    const legacy = { ...old, progressionFlags: { discovery: true } };
    const reconciled = reconcileGameSave(legacy, testContent);
    expect(reconciled).toEqual({ ...legacy, quests: {} });
    expect(isGameSave(reconciled, testContent)).toBe(true);
    expect(reconcileGameSave(reconciled, testContent)).toBe(reconciled);
  });

  it("does not migrate incompatible or malformed saves", () => {
    for (const invalid of [null, {}, { schemaVersion: 999 }]) {
      expect(reconcileGameSave(invalid, testContent)).toBe(invalid);
      expect(isGameSave(invalid, testContent)).toBe(false);
    }
  });

  it("persists active and completed historical quests", async () => {
    const initial = createTestGame();
    const game = {
      ...initial,
      quests: {
        active: {
          status: "active",
          startedAt: initial.lastSimulatedAt,
          objectiveProgress: { wheat: 12 },
        },
        completed: {
          status: "completed",
          startedAt: initial.lastSimulatedAt - 1000,
          completedAt: initial.lastSimulatedAt,
          objectiveProgress: { bread: 30 },
        },
      },
    } as const;
    const repository = createInMemorySaveRepository();
    await createSaveManager(repository, testContent).save(game);
    await expect(
      createSaveManager(repository, testContent).load(),
    ).resolves.toEqual(game);
  });

  it.each([
    null,
    [],
    { bad: { status: "active", startedAt: 0 } },
    {
      bad: {
        status: "completed",
        startedAt: 5,
        completedAt: 4,
        objectiveProgress: {},
      },
    },
    {
      bad: {
        status: "active",
        startedAt: 0,
        completedAt: 1,
        objectiveProgress: {},
      },
    },
    {
      bad: { status: "active", startedAt: 0, objectiveProgress: { wheat: -1 } },
    },
    {
      bad: {
        status: "active",
        startedAt: 0,
        objectiveProgress: { wheat: 1.5 },
      },
    },
  ])("rejects malformed quest data: %j", (quests) => {
    const game = { ...createTestGame(), quests };
    expect(reconcileGameSave(game, testContent)).toBe(game);
    expect(isGameSave(game, testContent)).toBe(false);
  });
});
