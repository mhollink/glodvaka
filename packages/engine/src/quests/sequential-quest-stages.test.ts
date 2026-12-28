import type { GameContent } from "@glodvaka/content";
import type {
  GameSave,
  NpcDefinition,
  QuestDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { meetsRequirements } from "../progression/requirements";
import {
  advanceTestGame,
  createTestGame,
  START,
  startTestActivity,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { completeQuestObjective } from "./complete-quest-objective";
import { getActiveQuestStage } from "./quest-stages";
import { recordQuestActivityProgress } from "./record-quest-activity-progress";

const npc: NpcDefinition = {
  id: "guide",
  name: "Guide",
  title: "Guide",
  description: "A guide.",
  nodeId: "test-town",
  dialogue: {
    entryNodeId: "hello",
    nodes: { hello: { text: "Hello", choices: [] } },
  },
};
const quest: QuestDefinition = {
  id: "ordered",
  name: "Ordered",
  description: "Follow the stages.",
  questPoints: 1,
  startNpcId: npc.id,
  completionNpcId: npc.id,
  objectives: [
    {
      id: "first",
      kind: "gather-items",
      description: "Get two logs.",
      activityId: "chop-birch",
      itemId: "birch-log",
      quantity: 2,
    },
    {
      id: "second",
      kind: "gather-items",
      description: "Get two more logs.",
      activityId: "chop-birch",
      itemId: "birch-log",
      quantity: 2,
    },
    {
      id: "talk",
      kind: "speak-to-npc",
      description: "Report to the guide.",
      npcId: npc.id,
    },
  ],
  stages: [
    { id: "first", title: "First", objectiveIds: ["first"] },
    { id: "second", title: "Second", objectiveIds: ["second"] },
    { id: "report", title: "Report", objectiveIds: ["talk"] },
  ],
  journal: [],
  rewards: {},
};
const content: GameContent = {
  ...testContent,
  npcs: { [npc.id]: npc },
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
const action = {
  activityId: "chop-birch",
  activityKind: "gathering",
  nodeId: "test-forest",
  itemsGained: { "birch-log": 1 },
  completedActions: 1,
} as const;

describe("Sequential quest stages", () => {
  it("does not credit the action completing a stage to the next stage", () => {
    const initial = active();
    const first = recordQuestActivityProgress(initial, content, action);
    expect(first.quests[quest.id]?.objectiveProgress).toEqual({ first: 1 });
    const second = recordQuestActivityProgress(first, content, action);
    expect(second.quests[quest.id]?.objectiveProgress).toEqual({ first: 2 });
    expect(getActiveQuestStage(second, quest)?.id).toBe("second");
    expect(
      recordQuestActivityProgress(second, content, action).quests[quest.id]
        ?.objectiveProgress,
    ).toEqual({ first: 2, second: 1 });
  });
  it("checks stage requirements and rejects premature dialogue", () => {
    const initial = active();
    const requirement = {
      kind: "quest-stage",
      questId: quest.id,
      stageId: "report",
    } as const;
    expect(meetsRequirements(initial, [requirement], content)).toBe(false);
    expect(() =>
      completeQuestObjective(initial, quest.id, "talk", {
        content,
        npcId: npc.id,
      }),
    ).toThrow(/not active yet/);
    const ready = [1, 2, 3, 4].reduce(
      (state) => recordQuestActivityProgress(state, content, action),
      initial,
    );
    expect(meetsRequirements(ready, [requirement], content)).toBe(true);
    const completed = completeQuestObjective(ready, quest.id, "talk", {
      content,
      npcId: npc.id,
    });
    expect(getActiveQuestStage(completed, quest)).toBeUndefined();
    expect(meetsRequirements(completed, [requirement], content)).toBe(false);
  });
  it("produces identical stage progress in a long simulation and short ticks", () => {
    const initial = startTestActivity(
      "test-forest",
      "chop-birch",
      active(),
      content,
    );
    const offline = advanceTestGame(initial, START + 25_000, content).state;
    let online = initial;
    for (let at = START + 1_000; at <= START + 25_000; at += 1_000)
      online = advanceTestGame(online, at, content).state;
    expect(offline.quests[quest.id]?.objectiveProgress).toEqual({
      first: 2,
      second: 2,
    });
    expect(online.quests).toEqual(offline.quests);
  });
});
