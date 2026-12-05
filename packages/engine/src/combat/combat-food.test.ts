import type { GameContent } from "@glodvaka/content";
import {
  addInventoryItem,
  type CombatFoodConfiguration,
  countBankItem,
  countInventoryItem,
  type ItemDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  advanceTestGame,
  createTestGame,
  executeTestCommand,
  START,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";

const food = {
  id: "test-food",
  name: "Test Food",
  stackable: false,
  category: "food",
  consumable: {
    kind: "food",
    heals: 4,
  },
} satisfies ItemDefinition;

const chicken = testContent.monsters["test-chicken"];

if (!chicken) {
  throw new Error("Missing test monster");
}

const content: GameContent = {
  ...testContent,
  items: {
    ...testContent.items,
    [food.id]: food,
  },
  monsters: {
    ...testContent.monsters,
    "test-chicken": {
      ...chicken,
      combat: {
        ...chicken.combat,
        maxHitpoints: 1_000,
        accuracy: 1,
        maxHit: 1,
      },
    },
  },
};

function startCombat(
  carried: number,
  stored: number,
  configuration: CombatFoodConfiguration = {
    itemId: food.id,
    quantity: 1,
    autoEatThreshold: 9,
  },
) {
  const initial = createTestGame(content);

  const backpack =
    carried > 0
      ? addInventoryItem(initial.character.backpack, food, carried)
      : initial.character.backpack;

  return executeTestCommand(
    {
      ...initial,
      character: {
        ...initial.character,
        backpack,
      },
      bank: {
        items: stored > 0 ? { [food.id]: stored } : {},
      },
    },
    {
      type: "START_ACTIVITY",
      nodeId: "test-farm",
      activityId: "fight-chicken",
      food: configuration,
    },
    START,
    content,
  ).state;
}

describe("Combat food logistics", () => {
  it("visits the bank when food must be withdrawn", () => {
    const state = startCombat(0, 10);

    expect(state.activeActivity?.phase).toBe("banking");
  });

  it("withdraws the configured amount of food", () => {
    const result = advanceTestGame(startCombat(0, 10), START + 20_000, content);

    expect(countInventoryItem(result.state.character.backpack, food.id)).toBe(
      1,
    );

    expect(countBankItem(result.state.bank, food.id)).toBe(9);

    expect(result.state.activeActivity?.phase).toBe("travel-to-activity");
  });

  it("keeps fighting after the last food until healing is needed again", () => {
    const afterEating = advanceTestGame(
      startCombat(1, 10),
      START + 8_000,
      content,
    );

    expect(afterEating.summary.itemsConsumed).toEqual({
      [food.id]: 1,
    });
    expect(afterEating.state.activeActivity?.phase).toBe("working");
    expect(
      countInventoryItem(afterEating.state.character.backpack, food.id),
    ).toBe(0);

    const depleted = advanceTestGame(
      afterEating.state,
      START + 12_000,
      content,
    );

    expect(depleted.state.activeActivity?.phase).toBe("travel-to-bank");
  });

  it("withdraws a partial food supply when necessary", () => {
    const result = advanceTestGame(
      startCombat(0, 2, {
        itemId: food.id,
        quantity: 3,
        autoEatThreshold: 9,
      }),
      START + 20_000,
      content,
    );

    expect(countInventoryItem(result.state.character.backpack, food.id)).toBe(
      2,
    );

    expect(countBankItem(result.state.bank, food.id)).toBe(0);

    expect(result.state.activeActivity?.status).toBe("running");
  });

  it("blocks combat when the food supply is exhausted", () => {
    const result = advanceTestGame(startCombat(1, 0), START + 40_000, content);

    expect(result.state.character.nodeId).toBe("test-town");

    expect(result.state.activeActivity?.status).toBe("blocked");

    expect(result.events).toContainEqual(
      expect.objectContaining({
        type: "ACTIVITY_BLOCKED",
        reason: "OUT_OF_FOOD",
      }),
    );
  });

  it("reserves backpack space for loot", () => {
    expect(() =>
      startCombat(0, 20, {
        itemId: food.id,
        quantity: 10,
        autoEatThreshold: 9,
      }),
    ).toThrow(/space for combat loot/);
  });

  it("rejects non-consumable food selections", () => {
    expect(() =>
      startCombat(0, 10, {
        itemId: "copper-ore",
        quantity: 1,
        autoEatThreshold: 9,
      }),
    ).toThrow(/Invalid combat food/);
  });

  it("rejects a threshold equal to maximum HP", () => {
    expect(() =>
      startCombat(0, 10, {
        itemId: food.id,
        quantity: 1,
        autoEatThreshold: 10,
      }),
    ).toThrow(/Invalid auto-eat threshold/);
  });

  it("remains deterministic across banking cycles", () => {
    const initial = startCombat(1, 10);
    const until = START + 120_000;

    const direct = advanceTestGame(initial, until, content);

    let chunked = initial;

    for (let at = START + 1_000; at <= until; at += 1_000) {
      chunked = advanceTestGame(chunked, at, content).state;
    }

    expect(chunked).toEqual(direct.state);
  });
});
