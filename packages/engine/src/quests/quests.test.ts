import type { GameContent } from "@glodvaka/content";
import {
  addInventoryItem,
  countBankItem,
  countInventoryItem,
  experienceForSkill,
  type GameSave,
  type NpcDefinition,
  type QuestDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getAvailableDialogueChoices } from "../npcs/dialogue-choices";
import { applyEffects } from "../progression/apply-effects";
import { meetsRequirement } from "../progression/requirements";
import {
  createTestGame,
  executeTestCommand,
  START,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { completeQuest } from "./complete-quest";
import { getQuestObjectiveDisplayProgress } from "./quest-objectives";
import { isQuestReady } from "./quest-readiness";
import { getQuestStatus } from "./quest-status";
import { startQuest } from "./start-quest";

const quest: QuestDefinition = {
  id: "supplies",
  name: "Supplies",
  description: "Bring supplies.",
  questPoints: 1,
  startNpcId: "giver",
  completionNpcId: "giver",
  journal: [],
  requirements: [{ kind: "flag", flagId: "introduced" }],
  objectives: [
    {
      id: "first",
      kind: "deliver-items",
      description: "Three logs",
      items: [{ itemId: "birch-log", quantity: 3 }],
    },
    {
      id: "second",
      kind: "deliver-items",
      description: "Two logs",
      items: [{ itemId: "birch-log", quantity: 2 }],
    },
  ],
  rewards: {
    coins: 500,
    experience: [{ skillId: "woodcutting", amount: 100 }],
  },
};
const npc: NpcDefinition = {
  id: "giver",
  name: "Eira",
  title: "Trader",
  description: "A trader.",
  nodeId: "test-village",
  dialogue: {
    entryNodeId: "greeting",
    nodes: {
      greeting: {
        text: "Hello",
        choices: [
          {
            text: "Accept",
            nextNodeId: "end",
            requirements: [
              {
                kind: "quest-status",
                questId: quest.id,
                status: "not-started",
              },
            ],
            effects: [{ kind: "start-quest", questId: quest.id }],
          },
          {
            text: "Complete",
            nextNodeId: "end",
            requirements: [{ kind: "quest-ready", questId: quest.id }],
            effects: [{ kind: "complete-quest", questId: quest.id }],
          },
          { text: "Leave", nextNodeId: "end" },
        ],
      },
      end: { text: "Farewell", choices: [] },
    },
  },
};
const content: GameContent = {
  ...testContent,
  quests: { [quest.id]: quest },
  npcs: { [npc.id]: npc },
};
const context = { content, npcId: npc.id };
function setup(): GameSave {
  const game = createTestGame(content);
  return {
    ...game,
    progressionFlags: { introduced: true },
    character: {
      ...game.character,
      nodeId: npc.nodeId,
      locationId: npc.nodeId,
    },
  };
}
function accept() {
  return startQuest(setup(), quest.id, context);
}
function withSupplies(
  state: GameSave,
  carried: number,
  banked: number,
): GameSave {
  const log = content.items["birch-log"];
  if (!log) throw new Error("Missing fixture item");
  return {
    ...state,
    character: {
      ...state.character,
      backpack: carried
        ? addInventoryItem(state.character.backpack, log, carried)
        : state.character.backpack,
    },
    bank: { items: banked ? { "birch-log": banked } : {} },
  };
}

describe("Quest lifecycle", () => {
  it("recognizes known unstarted quests but rejects unknown requirements", () => {
    expect(
      meetsRequirement(
        setup(),
        { kind: "quest-status", questId: quest.id, status: "not-started" },
        content,
      ),
    ).toBe(true);
    expect(
      meetsRequirement(
        setup(),
        { kind: "quest-status", questId: "unknown", status: "not-started" },
        content,
      ),
    ).toBe(false);
    expect(isQuestReady(withSupplies(setup(), 5, 0), quest.id, content)).toBe(
      false,
    );
  });

  it("validates acceptance requirements, NPC and location", () => {
    expect(() => startQuest(setup(), "unknown", context)).toThrow(
      /Unknown quest/,
    );
    expect(() => startQuest(setup(), quest.id, { content })).toThrow(
      /Invalid NPC/,
    );
    expect(() =>
      startQuest(createTestGame(content), quest.id, context),
    ).toThrow(/present/);
    expect(() =>
      startQuest({ ...setup(), progressionFlags: {} }, quest.id, context),
    ).toThrow(/Requirements/);
    expect(() => startQuest(accept(), quest.id, context)).toThrow(/already/);
  });

  it("does not complete unaccepted quests or double count delivery items", () => {
    expect(() =>
      completeQuest(withSupplies(setup(), 5, 0), quest.id, context),
    ).toThrow(/not active/);
    const game = withSupplies(accept(), 3, 1);
    expect(isQuestReady(game, quest.id, content)).toBe(false);
    expect(
      getQuestObjectiveDisplayProgress(game, quest).map(
        (objective) => objective.completed,
      ),
    ).toEqual([true, false]);
    expect(() => completeQuest(game, quest.id, context)).toThrow(/Objectives/);
    expect(countInventoryItem(game.character.backpack, "birch-log")).toBe(3);
    expect(countBankItem(game.bank, "birch-log")).toBe(1);
  });

  it("consumes backpack and bank supplies at an NPC without a bank, then awards once", () => {
    const game = {
      ...withSupplies(accept(), 2, 4),
      lastSimulatedAt: START + 1000,
    };
    expect(isQuestReady(game, quest.id, content)).toBe(true);
    const done = completeQuest(game, quest.id, context);
    expect(done.quests[quest.id]).toEqual({
      status: "completed",
      startedAt: START,
      completedAt: START + 1000,
      objectiveProgress: {},
    });
    expect(countInventoryItem(done.character.backpack, "birch-log")).toBe(0);
    expect(countBankItem(done.bank, "birch-log")).toBe(1);
    expect(done.character.coins).toBe(500);
    expect(experienceForSkill(done.character.skills, "woodcutting")).toBe(100);
    expect(
      getQuestObjectiveDisplayProgress(done, quest).every(
        (objective) => objective.completed,
      ),
    ).toBe(true);
    expect(() => completeQuest(done, quest.id, context)).toThrow(/not active/);
    expect(() => startQuest(done, quest.id, context)).toThrow(/already/);
    expect(countBankItem(game.bank, "birch-log")).toBe(4);
  });

  it("does not mutate inputs when a later effect fails", () => {
    const game = withSupplies(accept(), 0, 5);
    const original = JSON.parse(JSON.stringify(game));
    expect(() =>
      applyEffects(
        game,
        [
          { kind: "complete-quest", questId: quest.id },
          { kind: "set-flag", flagId: " " },
        ],
        context,
      ),
    ).toThrow();
    expect(game).toEqual(original);
  });

  it("runs acceptance and completion through the NPC command and filters choices", () => {
    const node = npc.dialogue.nodes.greeting;
    if (!node) throw new Error("Missing fixture node");
    const game = setup();
    expect(
      getAvailableDialogueChoices(game, node, content).map(
        (entry) => entry.choiceIndex,
      ),
    ).toEqual([0, 2]);
    const active = executeTestCommand(
      game,
      {
        type: "INTERACT_WITH_NPC",
        npcId: npc.id,
        choice: { dialogueNodeId: "greeting", choiceIndex: 0 },
      },
      START,
      content,
    ).state;
    expect(getQuestStatus(active, quest.id)).toBe("active");
    expect(
      getAvailableDialogueChoices(active, node, content).map(
        (entry) => entry.choiceIndex,
      ),
    ).toEqual([2]);
    const ready = withSupplies(active, 0, 5);
    expect(
      getAvailableDialogueChoices(ready, node, content).map(
        (entry) => entry.choiceIndex,
      ),
    ).toEqual([1, 2]);
    const done = executeTestCommand(
      ready,
      {
        type: "INTERACT_WITH_NPC",
        npcId: npc.id,
        choice: { dialogueNodeId: "greeting", choiceIndex: 1 },
      },
      START,
      content,
    ).state;
    expect(getQuestStatus(done, quest.id)).toBe("completed");
  });
});
