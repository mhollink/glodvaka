import type { GameContent } from "@runemark/content";
import { addInventoryItem, maxHitpointsForCharacter } from "@runemark/domain";
import { describe, expect, it } from "vitest";
import {
  advanceTestGame,
  createTestGame,
  executeTestCommand,
  START,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";

const monster = testContent.monsters["test-chicken"];

if (!monster) {
  throw new Error("Missing test monster");
}

const content: GameContent = {
  ...testContent,
  monsters: {
    ...testContent.monsters,
    [monster.id]: {
      ...monster,
      combat: {
        ...monster.combat,
        accuracy: 1,
        maxHit: 1,
        attackIntervalMs: 1_000,
      },
    },
  },
};

const DEATH_TIMESTAMP = START + 5_000;

function startCombat() {
  const initial = createTestGame(content);

  const item = content.items["copper-ore"];

  if (!item) {
    throw new Error("Missing test item");
  }

  return executeTestCommand(
    {
      ...initial,
      character: {
        ...initial.character,
        currentHitpoints: 1,
        coins: 250,
        backpack: addInventoryItem(initial.character.backpack, item, 3),
      },
      bank: {
        items: {
          bones: 20,
        },
      },
    },
    {
      type: "START_ACTIVITY",
      nodeId: "test-farm",
      activityId: "fight-chicken",
      combatStyle: "defensive",
    },
    START,
    content,
  ).state;
}

describe("Combat death and recovery", () => {
  it("terminates the active activity", () => {
    const result = advanceTestGame(startCombat(), DEATH_TIMESTAMP, content);

    expect(result.state.activeActivity).toBeNull();
    expect(result.state.standaloneTravel).toBeUndefined();
  });

  it("returns the player to the recovery location", () => {
    const result = advanceTestGame(startCombat(), DEATH_TIMESTAMP, content);

    expect(result.state.character.nodeId).toBe(content.respawnLocationId);

    expect(result.state.character.locationId).toBe(content.respawnLocationId);
  });

  it("restores maximum hitpoints", () => {
    const { state } = advanceTestGame(startCombat(), DEATH_TIMESTAMP, content);

    expect(state.character.currentHitpoints).toBe(
      maxHitpointsForCharacter(state.character),
    );
  });

  it("preserves possessions and progression", () => {
    const initial = startCombat();

    const { state } = advanceTestGame(initial, DEATH_TIMESTAMP, content);

    expect(state.character.backpack).toEqual(initial.character.backpack);

    expect(state.character.equipment).toEqual(initial.character.equipment);

    expect(state.character.coins).toBe(initial.character.coins);

    expect(state.character.skills).toEqual(initial.character.skills);

    expect(state.bank).toEqual(initial.bank);
  });

  it("emits a death event at the correct timestamp", () => {
    const result = advanceTestGame(startCombat(), START + 60_000, content);

    expect(result.events).toEqual([
      {
        type: "PLAYER_DEFEATED",
        nodeId: "test-farm",
        activityId: "fight-chicken",
        monsterId: "test-chicken",
        timestamp: DEATH_TIMESTAMP,
        respawnLocationId: content.respawnLocationId,
      },
    ]);
  });

  it("does not award rewards for the unfinished encounter", () => {
    const result = advanceTestGame(startCombat(), DEATH_TIMESTAMP, content);

    expect(result.summary.completedActions).toBe(0);
    expect(result.summary.bankTrips).toBe(0);
    expect(result.summary.coinsGained).toBe(0);
    expect(result.summary.itemsGained).toEqual({});
    expect(result.summary.experienceGained).toEqual({});
  });

  it("remains idle for the remaining offline period", () => {
    const initial = startCombat();

    const result = advanceTestGame(initial, START + 86_400_000, content);

    expect(result.state.activeActivity).toBeNull();
    expect(result.summary.completedActions).toBe(0);
    expect(result.events).toHaveLength(1);

    expect(result.state.lastSimulatedAt).toBe(START + 86_400_000);
  });

  it("does not emit another death event after recovery", () => {
    const defeated = advanceTestGame(startCombat(), DEATH_TIMESTAMP, content);

    const recovered = advanceTestGame(defeated.state, START + 60_000, content);

    expect(recovered.events).toEqual([]);
    expect(recovered.state.activeActivity).toBeNull();
  });

  it("allows starting another activity after recovery", () => {
    const defeated = advanceTestGame(startCombat(), DEATH_TIMESTAMP, content);

    const result = executeTestCommand(
      defeated.state,
      {
        type: "START_ACTIVITY",
        nodeId: "test-forest",
        activityId: "chop-birch",
      },
      DEATH_TIMESTAMP,
      content,
    );

    expect(result.state.activeActivity?.activityId).toBe("chop-birch");
  });

  it("prioritizes recovery over a pending command", () => {
    const result = executeTestCommand(
      startCombat(),
      {
        type: "START_ACTIVITY",
        nodeId: "test-forest",
        activityId: "chop-birch",
      },
      DEATH_TIMESTAMP,
      content,
    );

    expect(result.state.activeActivity).toBeNull();

    expect(result.events).toContainEqual(
      expect.objectContaining({
        type: "PLAYER_DEFEATED",
      }),
    );
  });

  it("remains deterministic across simulation boundaries", () => {
    const initial = startCombat();

    const direct = advanceTestGame(initial, START + 60_000, content);

    const first = advanceTestGame(initial, START + 4_500, content);

    const second = advanceTestGame(first.state, START + 60_000, content);

    expect(second.state).toEqual(direct.state);
    expect(second.events).toEqual(direct.events);
  });
});
