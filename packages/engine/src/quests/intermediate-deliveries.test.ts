import type { GameContent } from "@glodvaka/content";
import {
  addInventoryItem,
  countBankItem,
  countInventoryItem,
  type GameSave,
  type NpcDefinition,
  type QuestDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { meetsRequirements } from "../progression/requirements";
import { createTestGame, START } from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { completeQuest } from "./complete-quest";
import { completeQuestObjective } from "./complete-quest-objective";
import { getQuestObjectiveDisplayProgress } from "./quest-objectives";
import { isQuestReady } from "./quest-readiness";
import { getActiveQuestStage } from "./quest-stages";

const npc: NpcDefinition = {
  id: "scholar",
  name: "Scholar",
  title: "Scholar",
  description: "Studies finds.",
  nodeId: "test-town",
  dialogue: {
    entryNodeId: "hello",
    nodes: { hello: { text: "Hello", choices: [] } },
  },
};
const quest: QuestDefinition = {
  id: "handover",
  name: "Handover",
  description: "Deliver goods in two steps.",
  questPoints: 1,
  startNpcId: npc.id,
  completionNpcId: npc.id,
  objectives: [
    {
      id: "deliver",
      kind: "deliver-items",
      npcId: npc.id,
      description: "Hand over three logs.",
      items: [
        { itemId: "birch-log", quantity: 1 },
        { itemId: "birch-log", quantity: 2 },
      ],
    },
    {
      id: "finish",
      kind: "deliver-items",
      description: "Bring one more log.",
      items: [{ itemId: "birch-log", quantity: 1 }],
    },
  ],
  stages: [
    { id: "handover", title: "Handover", objectiveIds: ["deliver"] },
    { id: "finish", title: "Finish", objectiveIds: ["finish"] },
  ],
  journal: [],
  rewards: { coins: 5 },
};
const content: GameContent = {
  ...testContent,
  quests: { [quest.id]: quest },
  npcs: { [npc.id]: npc },
};
const context = { content, npcId: npc.id };
const requirement = {
  kind: "quest-objective-ready",
  questId: quest.id,
  objectiveId: "deliver",
} as const;
function active(): GameSave {
  const game = createTestGame(content);
  const log = content.items["birch-log"];
  if (!log) throw new Error("Missing log fixture");
  return {
    ...game,
    character: {
      ...game.character,
      backpack: addInventoryItem(game.character.backpack, log, 1),
    },
    bank: { items: { "birch-log": 3 } },
    quests: {
      [quest.id]: { status: "active", startedAt: START, objectiveProgress: {} },
    },
  };
}

describe("Intermediate quest deliveries", () => {
  it("requires a handover even when enough items are owned", () => {
    const initial = active();
    expect(isQuestReady(initial, quest.id, content)).toBe(false);
    expect(getActiveQuestStage(initial, quest)?.id).toBe("handover");
    expect(getQuestObjectiveDisplayProgress(initial, quest)[0]?.completed).toBe(
      false,
    );
    expect(meetsRequirements(initial, [requirement], content)).toBe(true);
  });
  it("consumes only the intermediate items, from backpack then bank, and never twice", () => {
    const initial = active();
    const delivered = completeQuestObjective(
      initial,
      quest.id,
      "deliver",
      context,
    );
    expect(countInventoryItem(delivered.character.backpack, "birch-log")).toBe(
      0,
    );
    expect(countBankItem(delivered.bank, "birch-log")).toBe(1);
    expect(countBankItem(initial.bank, "birch-log")).toBe(3);
    expect(delivered.quests[quest.id]?.objectiveProgress).toEqual({
      deliver: 1,
    });
    expect(
      getQuestObjectiveDisplayProgress(delivered, quest)[0]?.completed,
    ).toBe(true);
    expect(meetsRequirements(delivered, [requirement], content)).toBe(false);
    expect(
      completeQuestObjective(delivered, quest.id, "deliver", context),
    ).toBe(delivered);
    const completed = completeQuest(delivered, quest.id, context);
    expect(countBankItem(completed.bank, "birch-log")).toBe(0);
    expect(completed.character.coins).toBe(5);
    expect(completed.quests[quest.id]?.status).toBe("completed");
  });
  it("rejects insufficient quantities, the wrong NPC and ordinary final deliveries", () => {
    const initial = { ...active(), bank: { items: { "birch-log": 1 } } };
    expect(meetsRequirements(initial, [requirement], content)).toBe(false);
    expect(() =>
      completeQuestObjective(initial, quest.id, "deliver", context),
    ).toThrow(/missing/);
    expect(countBankItem(initial.bank, "birch-log")).toBe(1);
    expect(() =>
      completeQuestObjective(active(), quest.id, "deliver", {
        ...context,
        npcId: "other",
      }),
    ).toThrow(/Invalid NPC/);
    expect(() =>
      completeQuestObjective(active(), quest.id, "finish", context),
    ).toThrow(/Invalid dialogue objective/);
  });
});
