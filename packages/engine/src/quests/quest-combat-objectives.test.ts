import type { GameContent } from "@glodvaka/content";
import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  advanceTestGame,
  createTestGame,
  executeTestCommand,
  START,
  startTestActivity,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { meetsQuestObjectives } from "./quest-objectives";
import { recordQuestActivityProgress } from "./record-quest-activity-progress";

const quest: QuestDefinition = {
  id: "combat-training",
  name: "Combat training",
  description: "Defeat chickens.",
  questPoints: 1,
  startNpcId: "giver",
  completionNpcId: "giver",
  objectives: [
    {
      id: "kills",
      kind: "kill-monsters",
      description: "Defeat 20 chickens.",
      monsterId: "test-chicken",
      quantity: 20,
    },
  ],
  journal: [],
  rewards: {},
};
const content: GameContent = {
  ...testContent,
  quests: { [quest.id]: quest },
};

function active(): GameSave {
  return {
    ...createTestGame(content),
    quests: {
      [quest.id]: { status: "active", startedAt: START, objectiveProgress: {} },
    },
  };
}

const combat = {
  activityId: "fight-chicken",
  activityKind: "combat",
  nodeId: "test-farm",
  itemsGained: {},
  completedActions: 3,
} as const;

describe("Combat quest objectives", () => {
  it("counts completed encounters rather than loot quantities and caps progress", () => {
    const initial = active();
    const first = recordQuestActivityProgress(initial, content, {
      ...combat,
      itemsGained: { bones: 10 },
    });
    expect(first.quests[quest.id]?.objectiveProgress).toEqual({ kills: 3 });
    expect(meetsQuestObjectives(first, quest)).toBe(false);

    const ready = recordQuestActivityProgress(first, content, {
      ...combat,
      completedActions: 100,
    });
    expect(ready.quests[quest.id]?.objectiveProgress).toEqual({ kills: 20 });
    expect(meetsQuestObjectives(ready, quest)).toBe(true);
    expect(recordQuestActivityProgress(ready, content, combat)).toBe(ready);
    expect(initial.quests[quest.id]?.objectiveProgress).toEqual({});
  });

  it("ignores non-combat activities, unrelated monsters and unfinished encounters", () => {
    const initial = active();
    const expanded: GameContent = {
      ...content,
      activities: {
        ...content.activities,
        "fight-other": {
          id: "fight-other",
          name: "Fight another monster",
          kind: "combat",
          monsterId: "other-monster",
        },
      },
    };
    expect(
      recordQuestActivityProgress(initial, expanded, {
        ...combat,
        activityId: "fight-other",
      }),
    ).toBe(initial);
    expect(
      recordQuestActivityProgress(initial, content, {
        ...combat,
        activityId: "chop-birch",
        activityKind: "gathering",
      }),
    ).toBe(initial);
    expect(
      recordQuestActivityProgress(initial, content, {
        ...combat,
        completedActions: 0,
      }),
    ).toBe(initial);
  });

  it("matches the monster regardless of the activity or site identifier", () => {
    const expanded: GameContent = {
      ...content,
      activities: {
        ...content.activities,
        "fight-chicken-elsewhere": {
          id: "fight-chicken-elsewhere",
          name: "Fight Chicken elsewhere",
          kind: "combat",
          monsterId: "test-chicken",
        },
      },
    };
    const game = recordQuestActivityProgress(active(), expanded, {
      ...combat,
      activityId: "fight-chicken-elsewhere",
      nodeId: "another-site",
    });
    expect(game.quests[quest.id]?.objectiveProgress).toEqual({ kills: 3 });
  });

  it("updates multiple active quests and ignores unaccepted and completed quests", () => {
    const other = { ...quest, id: "other" };
    const completed = { ...quest, id: "completed" };
    const unaccepted = { ...quest, id: "unaccepted" };
    const expanded: GameContent = {
      ...content,
      quests: { ...content.quests, other, completed, unaccepted },
    };
    const initial: GameSave = {
      ...active(),
      quests: {
        ...active().quests,
        other: { status: "active", startedAt: START, objectiveProgress: {} },
        completed: {
          status: "completed",
          startedAt: START,
          completedAt: START,
          objectiveProgress: { kills: 20 },
        },
      },
    };
    const game = recordQuestActivityProgress(initial, expanded, combat);
    expect(game.quests[quest.id]?.objectiveProgress).toEqual({ kills: 3 });
    expect(game.quests.other?.objectiveProgress).toEqual({ kills: 3 });
    expect(game.quests.completed).toBe(initial.quests.completed);
    expect(game.quests.unaccepted).toBeUndefined();
  });

  it("tracks actual kills identically across online and offline simulations", () => {
    const initial = startTestActivity(
      "test-farm",
      "fight-chicken",
      active(),
      content,
    );
    const until = START + 60_000;
    const offline = advanceTestGame(initial, until, content);
    const kills = offline.summary.completedActions;
    expect(kills).toBeGreaterThan(0);
    expect(offline.state.quests[quest.id]?.objectiveProgress).toEqual({
      kills: Math.min(20, kills),
    });

    let online = initial;
    let onlineKills = 0;
    for (let at = START + 1_000; at <= until; at += 1_000) {
      const result = advanceTestGame(online, at, content);
      online = result.state;
      onlineKills += result.summary.completedActions;
    }
    expect(onlineKills).toBe(kills);
    expect(online.quests).toEqual(offline.state.quests);
  });

  it("does not count an encounter where the player is defeated", () => {
    const monster = content.monsters["test-chicken"];
    if (!monster) throw new Error("Missing test monster");
    const expanded: GameContent = {
      ...content,
      monsters: {
        ...content.monsters,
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
    const game = active();
    const initial = executeTestCommand(
      {
        ...game,
        character: { ...game.character, currentHitpoints: 1 },
      },
      {
        type: "START_ACTIVITY",
        nodeId: "test-farm",
        activityId: "fight-chicken",
        combatStyle: "defensive",
      },
      START,
      expanded,
    ).state;
    const result = advanceTestGame(initial, START + 5_000, expanded);
    expect(
      result.events.some((event) => event.type === "PLAYER_DEFEATED"),
    ).toBe(true);
    expect(result.summary.completedActions).toBe(0);
    expect(result.state.quests[quest.id]?.objectiveProgress).toEqual({});
  });
});
