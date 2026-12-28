import type { GameContent } from "@glodvaka/content";
import type {
  GameSave,
  NpcDefinition,
  QuestDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  createTestGame,
  executeTestCommand,
  START,
} from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { completeQuestObjective } from "./complete-quest-objective";
import { isQuestReady } from "./quest-readiness";

const quest: QuestDefinition = {
  id: "investigation",
  name: "Investigation",
  description: "Ask the scholar about the markings.",
  questPoints: 1,
  startNpcId: "giver",
  completionNpcId: "giver",
  objectives: [
    {
      id: "consult",
      kind: "speak-to-npc",
      npcId: "scholar",
      description: "Ask the scholar about the markings.",
    },
    {
      id: "kills",
      kind: "kill-monsters",
      monsterId: "test-chicken",
      quantity: 2,
      description: "Defeat two chickens.",
    },
  ],
  journal: [],
  rewards: {},
};
const scholar: NpcDefinition = {
  id: "scholar",
  name: "Scholar",
  title: "Scholar",
  description: "Studies old markings.",
  nodeId: "test-village",
  dialogue: {
    entryNodeId: "greeting",
    nodes: {
      greeting: {
        text: "Greetings.",
        choices: [
          { text: "Ask about the markings.", nextNodeId: "explain" },
          { text: "Goodbye.", nextNodeId: "farewell" },
        ],
      },
      explain: {
        text: "These markings are ancient.",
        onEnter: [
          {
            kind: "complete-objective",
            questId: quest.id,
            objectiveId: "consult",
          },
        ],
        choices: [],
      },
      farewell: { text: "Farewell.", choices: [] },
    },
  },
};
const giver: NpcDefinition = {
  ...scholar,
  id: "giver",
  name: "Quest giver",
  nodeId: "test-town",
  dialogue: {
    entryNodeId: "greeting",
    nodes: { greeting: { text: "Greetings.", choices: [] } },
  },
};
const content: GameContent = {
  ...testContent,
  npcs: { [scholar.id]: scholar, [giver.id]: giver },
  quests: { [quest.id]: quest },
};
const context = { content, npcId: scholar.id };

function atScholar(): GameSave {
  const game = createTestGame(content);
  return {
    ...game,
    character: {
      ...game.character,
      nodeId: scholar.nodeId,
      locationId: scholar.nodeId,
    },
  };
}

function active(): GameSave {
  return {
    ...atScholar(),
    quests: {
      [quest.id]: {
        status: "active",
        startedAt: START,
        objectiveProgress: { kills: 2 },
      },
    },
  };
}

function complete(game: GameSave): GameSave {
  return completeQuestObjective(game, quest.id, "consult", context);
}

describe("Dialogue quest objectives", () => {
  it("completes the conversation at an NPC other than the quest giver", () => {
    const initial = active();
    expect(isQuestReady(initial, quest.id, content)).toBe(false);
    const game = complete(initial);
    expect(game.quests[quest.id]?.objectiveProgress).toEqual({
      kills: 2,
      consult: 1,
    });
    expect(isQuestReady(game, quest.id, content)).toBe(true);
    expect(game.quests[quest.id]?.status).toBe("active");
    expect(initial.quests[quest.id]?.objectiveProgress).toEqual({ kills: 2 });
  });

  it("preserves the state on repeated conversations", () => {
    const game = complete(active());
    expect(complete(game)).toBe(game);
  });

  it("ignores dialogue before acceptance or after quest completion", () => {
    const initial = atScholar();
    expect(complete(initial)).toBe(initial);
    const completed: GameSave = {
      ...initial,
      quests: {
        [quest.id]: {
          status: "completed",
          startedAt: START,
          completedAt: START,
          objectiveProgress: { kills: 2, consult: 1 },
        },
      },
    };
    expect(complete(completed)).toBe(completed);
  });

  it("rejects the wrong NPC and a player at the wrong location", () => {
    expect(() =>
      completeQuestObjective(active(), quest.id, "consult", {
        content,
        npcId: giver.id,
      }),
    ).toThrow(/Invalid NPC/);
    const game = active();
    expect(() =>
      complete({
        ...game,
        character: {
          ...game.character,
          nodeId: giver.nodeId,
          locationId: giver.nodeId,
        },
      }),
    ).toThrow(/present/);
  });

  it("rejects unknown quests, unknown objectives and non-dialogue objectives", () => {
    expect(() =>
      completeQuestObjective(active(), "unknown", "consult", context),
    ).toThrow(/Unknown quest/);
    expect(() =>
      completeQuestObjective(active(), quest.id, "unknown", context),
    ).toThrow(/Invalid dialogue objective/);
    expect(() =>
      completeQuestObjective(active(), quest.id, "kills", context),
    ).toThrow(/Invalid dialogue objective/);
  });

  it("only progresses when the relevant dialogue node is entered through a command", () => {
    const initial = active();
    const opened = executeTestCommand(
      initial,
      { type: "INTERACT_WITH_NPC", npcId: scholar.id },
      START,
      content,
    ).state;
    expect(opened.quests).toEqual(initial.quests);
    const unrelated = executeTestCommand(
      opened,
      {
        type: "INTERACT_WITH_NPC",
        npcId: scholar.id,
        choice: { dialogueNodeId: "greeting", choiceIndex: 1 },
      },
      START,
      content,
    ).state;
    expect(unrelated.quests).toEqual(initial.quests);
    const discussed = executeTestCommand(
      opened,
      {
        type: "INTERACT_WITH_NPC",
        npcId: scholar.id,
        choice: { dialogueNodeId: "greeting", choiceIndex: 0 },
      },
      START,
      content,
    ).state;
    expect(isQuestReady(discussed, quest.id, content)).toBe(true);
    expect(discussed.quests[quest.id]?.objectiveProgress).toEqual({
      kills: 2,
      consult: 1,
    });
  });
});
