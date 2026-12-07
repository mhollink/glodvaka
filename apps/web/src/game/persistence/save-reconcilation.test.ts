import type { GameContent } from "@glodvaka/content";
import type {
  ActivitySession,
  GameSave,
  TravelProgress,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { testContent } from "@/test/fixtures/test-content";
import { createTestGame } from "@/test/fixtures/test-game";
import { reconcileGameSave } from "./save-reconciliation";
import { isGameSave } from "./save-validation";

const mine = {
  id: "mine-copper",
  kind: "gathering",
  name: "Mine copper",
  skillId: "mining",
  durationMs: 10_000,
  experiencePerAction: 5,
  rewards: { kind: "fixed", drops: [{ itemId: "copper-ore", quantity: 1 }] },
} as const;

const recipe = {
  id: "smelt-copper",
  kind: "production",
  name: "Smelt copper",
  skillId: "smithing",
  durationMs: 10_000,
  experiencePerAction: 5,
  requiredFacility: ["forge"],
  inputs: [{ itemId: "copper-ore", quantity: 1 }],
  outputs: [{ itemId: "copper-bar", quantity: 1 }],
} as const;

const route = {
  id: "mine-to-town",
  fromId: "test-mine",
  toId: "test-town",
  durationMs: 5_000,
} as const;

const content: GameContent = {
  ...testContent,
  items: {
    ...testContent.items,
    "copper-bar": {
      id: "copper-bar",
      name: "Copper bar",
      stackable: false,
      category: "ore",
    },
  },
  skills: {
    ...testContent.skills,
    smithing: { id: "smithing", name: "Smithing", category: "production" },
  },
  activities: { [mine.id]: mine, [recipe.id]: recipe },
  locations: {
    ...testContent.locations,
    "test-town": {
      id: "test-town",
      name: "Test town",
      regionId: "test-region",
      facilities: ["bank", "forge"],
    },
    "other-town": {
      id: "other-town",
      name: "Other town",
      regionId: "test-region",
      facilities: ["bank"],
    },
  },
  sites: {
    "test-mine": {
      id: "test-mine",
      name: "Test mine",
      regionId: "test-region",
      activityIds: [mine.id],
    },
  },
  routes: { [route.id]: route },
};

const travel: TravelProgress = {
  index: 0,
  legs: [
    {
      routeId: route.id,
      fromId: route.fromId,
      toId: route.toId,
      durationMs: route.durationMs,
    },
  ],
};

function workingGame(): GameSave {
  const game = createTestGame();
  return {
    ...game,
    character: {
      ...game.character,
      nodeId: "test-mine",
      coins: 125,
      skills: { ...game.character.skills, mining: 350 },
      backpack: {
        ...game.character.backpack,
        slots: [{ itemId: "copper-ore", quantity: 1 }],
      },
    },
    bank: { items: { "copper-ore": 42 } },
    activeActivity: {
      activityId: mine.id,
      nodeId: "test-mine",
      status: "running",
      phase: "working",
      elapsedMs: 4_000,
      travel: null,
    },
  };
}

function withSession(
  game: GameSave,
  overrides: Partial<ActivitySession>,
  nodeId = game.character.nodeId,
): GameSave {
  if (!game.activeActivity) throw new Error("Missing fixture activity");
  return {
    ...game,
    character: { ...game.character, nodeId },
    activeActivity: { ...game.activeActivity, ...overrides },
  };
}

function withoutFacility(
  facility: "bank" | "forge",
  town = "test-town",
): GameContent {
  const location = content.locations[town];
  if (!location) throw new Error(`Unknown fixture town: ${town}`);
  return {
    ...content,
    locations: {
      ...content.locations,
      [town]: {
        ...location,
        facilities:
          location.facilities?.filter((value) => value !== facility) ?? [],
      },
    },
  };
}

function changedMine(overrides: {
  durationMs?: number;
  experiencePerAction?: number;
}): GameContent {
  return {
    ...content,
    activities: { ...content.activities, [mine.id]: { ...mine, ...overrides } },
  };
}

function expectStopped(game: GameSave, currentContent: GameContent): void {
  expect(isGameSave(game, content)).toBe(true);
  const expected = { ...game, activeActivity: null };
  const result = reconcileGameSave(game, currentContent);
  expect(result).toEqual(expected);
  expect(isGameSave(result, currentContent)).toBe(true);
  expect(reconcileGameSave(result, currentContent)).toBe(result);
  expect(game.activeActivity).not.toBeNull();
}

function expectUnchanged(game: GameSave, currentContent: GameContent): void {
  expect(isGameSave(game, currentContent)).toBe(true);
  expect(reconcileGameSave(game, currentContent)).toBe(game);
}

describe("Save reconciliation", () => {
  it("merges previously separate bones into one slot without losing any", () => {
    const bonesContent: GameContent = {
      ...content,
      items: {
        ...content.items,
        bones: {
          id: "bones",
          name: "Bones",
          stackable: true,
          category: "monster-drop",
        },
      },
    };
    const initial = workingGame();
    const oldSave = {
      ...initial,
      character: {
        ...initial.character,
        backpack: {
          ...initial.character.backpack,
          slots: [
            { itemId: "bones", quantity: 1 },
            { itemId: "copper-ore", quantity: 1 },
            { itemId: "bones", quantity: 1 },
            { itemId: "bones", quantity: 1 },
          ],
        },
      },
    };
    const reconciled = reconcileGameSave(oldSave, bonesContent);
    expect(isGameSave(reconciled, bonesContent)).toBe(true);
    expect((reconciled as GameSave).character.backpack.slots).toEqual([
      { itemId: "bones", quantity: 3 },
      { itemId: "copper-ore", quantity: 1 },
    ]);
    expect(reconcileGameSave(reconciled, bonesContent)).toBe(reconciled);
  });

  it("preserves an idle save", () => {
    expectUnchanged(createTestGame(), content);
  });

  it("preserves an unchanged active activity", () => {
    expectUnchanged(workingGame(), content);
  });

  it("stops a removed activity without losing persistent progress", () => {
    expectStopped(workingGame(), {
      ...content,
      activities: { [recipe.id]: recipe },
    });
  });

  it("stops an activity removed from its site", () => {
    const site = content.sites["test-mine"];
    if (!site) throw new Error("Missing fixture site");
    expectStopped(workingGame(), {
      ...content,
      sites: { "test-mine": { ...site, activityIds: [] } },
    });
  });

  it("stops production when its required facility is removed", () => {
    const game = withSession(
      workingGame(),
      {
        activityId: recipe.id,
        nodeId: "test-town",
      },
      "test-town",
    );
    expectStopped(game, withoutFacility("forge"));
  });

  it("preserves production when only its local bank is removed", () => {
    const game = withSession(
      workingGame(),
      {
        activityId: recipe.id,
        nodeId: "test-town",
      },
      "test-town",
    );
    expectUnchanged(game, withoutFacility("bank"));
  });

  it("stops banking when the current bank is removed", () => {
    const game = withSession(workingGame(), { phase: "banking" }, "test-town");
    expectStopped(game, withoutFacility("bank"));
  });

  it("stops travel to a bank that no longer exists", () => {
    const game = withSession(workingGame(), {
      phase: "travel-to-bank",
      travel,
      elapsedMs: 1_000,
    });
    expectStopped(game, withoutFacility("bank"));
  });

  it("preserves travel when an unrelated bank is removed", () => {
    const game = withSession(workingGame(), {
      phase: "travel-to-bank",
      travel,
      elapsedMs: 1_000,
    });
    expectUnchanged(game, withoutFacility("bank", "other-town"));
  });

  it("preserves progress after an XP reward change", () => {
    expectUnchanged(workingGame(), changedMine({ experiencePerAction: 20 }));
  });

  it("preserves progress when the action duration increases", () => {
    expectUnchanged(workingGame(), changedMine({ durationMs: 20_000 }));
  });

  it.each([4_000, 3_000])(
    "resets unfinished work when the new duration is %i ms",
    (durationMs) => {
      const game = workingGame();
      const currentContent = changedMine({ durationMs });
      const result = reconcileGameSave(game, currentContent);
      expect(result).toEqual({
        ...game,
        activeActivity: { ...game.activeActivity, elapsedMs: 0 },
      });
      expect(isGameSave(result, currentContent)).toBe(true);
      expect(reconcileGameSave(result, currentContent)).toBe(result);
    },
  );

  it("stops an activity travelling along a removed route", () => {
    const game = withSession(workingGame(), {
      phase: "travel-to-bank",
      travel,
      elapsedMs: 1_000,
    });
    expectStopped(game, { ...content, routes: {} });
  });

  it("cancels standalone travel when a route duration changes", () => {
    const original = { ...workingGame(), activeActivity: null };
    const game: GameSave = {
      ...original,
      standaloneTravel: {
        destinationId: "test-town",
        elapsedMs: 1_000,
        travel,
      },
    };
    const currentContent = {
      ...content,
      routes: { [route.id]: { ...route, durationMs: 7_000 } },
    };
    expect(isGameSave(game, content)).toBe(true);
    const result = reconcileGameSave(game, currentContent);
    expect(result).toEqual(original);
    expect(isGameSave(result, currentContent)).toBe(true);
  });

  it("preserves valid standalone travel", () => {
    const game: GameSave = {
      ...workingGame(),
      activeActivity: null,
      standaloneTravel: {
        destinationId: "test-town",
        elapsedMs: 1_000,
        travel,
      },
    };
    expectUnchanged(game, content);
  });

  it("does not repair invalid persistent character data", () => {
    const game = workingGame();
    const invalid = { ...game, character: { ...game.character, coins: -1 } };
    expect(isGameSave(reconcileGameSave(invalid, content), content)).toBe(
      false,
    );
  });

  it("initializes progression flags for legacy saves", () => {
    const { progressionFlags: _flags, ...legacy } = createTestGame();

    const result = reconcileGameSave(legacy, testContent);

    expect(result).toEqual({
      ...legacy,
      progressionFlags: {},
    });

    expect(isGameSave(result, testContent)).toBe(true);
  });

  it("preserves existing progression flags", () => {
    const game = {
      ...createTestGame(),
      progressionFlags: {
        "test-discovery": true,
      } as const,
    };

    expect(reconcileGameSave(game, testContent)).toBe(game);
  });

  it.each([null, undefined, { schemaVersion: 999 }])(
    "leaves malformed saves for strict validation: %j",
    (value) => {
      expect(reconcileGameSave(value, content)).toBe(value);
      expect(isGameSave(value, content)).toBe(false);
    },
  );
});
