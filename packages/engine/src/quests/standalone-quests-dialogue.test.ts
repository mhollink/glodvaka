import { gameContent } from "@glodvaka/content";
import {
  countBankItem,
  createCharacter,
  createGameSave,
  depositBankItems,
  experienceForLevel,
  type GameSave,
  type NpcDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getAvailableDialogueChoices } from "../npcs/dialogue-choices";
import { interactWithNpc } from "../npcs/npc-interaction";
import { meetsRequirements } from "../progression/requirements";
import { getActiveQuestStage } from "./quest-stages";
import { recordQuestActivityProgress } from "./record-quest-activity-progress";

const web = "a-webbed-path";
const tools = "a-stronger-hand";
const hearth = "a-hearth-against-the-cold";
const kiln = "the-kiln-never-sleeps";
const knot = "a-knot-across-the-sea";
const borrowed = "borrowed-by-the-tide";
const forager = "a-foragers-eye";
const ash = "a-meal-from-the-ash";
const locket = "salt-worn-locket";
const greenwoods = "goldvale-greenwood";
const coast = "westshore-greywater-coast";
const cove = "westshore-saltwater-cove";
const woods = "eldermoor-mossveil-woods";
const hollow = "ashenfields-cinderbloom-hollow";

function player(level = 60, tutorialFinished = true): GameSave {
  const character = createCharacter({
    id: "traveller",
    name: "Eira",
    locationId: "eldenvik",
    skills: Object.values(gameContent.skills),
  });
  const state = createGameSave({
    id: "unnatural-hunger-test",
    lastSimulatedAt: 1_790_000_000_000,
    randomState: 42,
    character: {
      ...character,
      skills: Object.fromEntries(
        Object.keys(character.skills).map((id) => [
          id,
          experienceForLevel(level),
        ]),
      ),
    },
  });
  return {
    ...state,
    quests: tutorialFinished
      ? {
          "trouble-in-the-pasture": {
            status: "completed",
            startedAt: 0,
            completedAt: 0,
            objectiveProgress: {},
          },
        }
      : {},
  };
}

/** Exercise real NPC interactions; stage encounters and banked goods are arranged by the test. */
class QuestPlaythrough {
  private npc?: NpcDefinition;
  private nodeId = "";

  state: GameSave;

  constructor(state: GameSave) {
    this.state = state;
  }

  visit(npcId: string): void {
    const npc = gameContent.npcs[npcId];
    if (!npc) throw new Error(`Missing NPC: ${npcId}`);
    this.npc = npc;
    this.nodeId = npc.dialogue.entryNodeId;
    this.state = interactWithNpc(
      {
        ...this.state,
        character: {
          ...this.state.character,
          nodeId: npc.nodeId,
          locationId: npc.nodeId,
        },
      },
      gameContent,
      { type: "INTERACT_WITH_NPC", npcId },
    );
  }

  private choices() {
    const node = this.npc?.dialogue.nodes[this.nodeId];
    if (!node) throw new Error(`Missing dialogue node: ${this.nodeId}`);
    return getAvailableDialogueChoices(this.state, node, gameContent);
  }

  offers(nextNodeId: string): boolean {
    return this.choices().some(
      ({ choice }) => choice.nextNodeId === nextNodeId,
    );
  }

  choose(...destinations: string[]): void {
    for (const nextNodeId of destinations) {
      const match = this.choices().find(
        ({ choice }) => choice.nextNodeId === nextNodeId,
      );
      if (!this.npc || !match)
        throw new Error(`Unavailable choice: ${this.nodeId} -> ${nextNodeId}`);
      this.state = interactWithNpc(this.state, gameContent, {
        type: "INTERACT_WITH_NPC",
        npcId: this.npc.id,
        choice: { dialogueNodeId: this.nodeId, choiceIndex: match.choiceIndex },
      });
      this.nodeId = nextNodeId;
    }
  }

  supply(questId: string, objectiveId: string): void {
    const objective = gameContent.quests[questId]?.objectives.find(
      (entry) => entry.id === objectiveId,
    );
    if (objective?.kind !== "deliver-items")
      throw new Error(`Missing delivery: ${questId}:${objectiveId}`);
    for (const { itemId } of objective.items) {
      expect(gameContent.items[itemId]).toBeDefined();
    }
    this.state = {
      ...this.state,
      bank: depositBankItems(this.state.bank, objective.items),
    };
  }

  kill(activityId: string, nodeId: string, quantity: number): void {
    this.state = recordQuestActivityProgress(this.state, gameContent, {
      activityId,
      activityKind: "combat",
      nodeId,
      itemsGained: {},
      completedActions: quantity,
    });
  }

  gain(
    activityId: string,
    activityKind: "gathering" | "production",
    nodeId: string,
    itemId: string,
    quantity: number,
  ): void {
    expect(gameContent.activities[activityId]?.kind).toBe(activityKind);
    expect(gameContent.items[itemId]).toBeDefined();
    // In the game the activity stores the output before recording its progress.
    this.state = {
      ...this.state,
      bank: depositBankItems(this.state.bank, [{ itemId, quantity }]),
    };
    this.state = recordQuestActivityProgress(this.state, gameContent, {
      activityId,
      activityKind,
      nodeId,
      itemsGained: { [itemId]: quantity },
      completedActions: quantity,
    });
  }

  stage(questId: string): string | undefined {
    const quest = gameContent.quests[questId];
    if (!quest) throw new Error(`Missing quest: ${questId}`);
    return getActiveQuestStage(this.state, quest)?.id;
  }

  bank(itemId: string): number {
    return countBankItem(this.state.bank, itemId);
  }

  eligibleLoot(monsterId: string, itemId: string): number[] {
    const loot = gameContent.monsters[monsterId]?.loot;
    if (loot?.kind !== "all") throw new Error(`Missing loot: ${monsterId}`);
    return loot.rewards.flatMap((reward) =>
      reward.kind === "quest-item" &&
      reward.itemId === itemId &&
      meetsRequirements(this.state, reward.requirements, gameContent)
        ? [reward.oneIn]
        : [],
    );
  }
}

describe("Standalone side quests", () => {
  it("requires only the Goldvale introduction and the relevant new skills", () => {
    for (const id of [web, tools, hearth, kiln, knot, borrowed, forager, ash]) {
      const quest = gameContent.quests[id];
      expect(quest).toBeDefined();
      const prerequisites = quest?.requirements?.filter(
        (requirement) => requirement.kind === "quest-status",
      );
      expect(prerequisites).toHaveLength(1);
      expect(prerequisites?.[0]).toMatchObject({
        kind: "quest-status",
        questId: "trouble-in-the-pasture",
        status: "completed",
      });
    }
    const novice = new QuestPlaythrough(player(60, false));
    novice.visit("aksel");
    expect(novice.offers("web-offer")).toBe(false);

    const inexperienced = new QuestPlaythrough(player(15));
    inexperienced.visit("ragnhild");
    inexperienced.choose("pickaxe-offer", "pickaxe-request");
    expect(inexperienced.offers("pickaxe-started")).toBe(false);

    const cook = new QuestPlaythrough(player(25));
    cook.visit("ylva");
    cook.choose("miners-supper", "miners-supper-request");
    expect(cook.offers("miners-supper-agreed")).toBe(false);

    const gatherer = new QuestPlaythrough(player(51));
    gatherer.visit("signy");
    gatherer.choose("ashland-supper", "ashland-supper-request");
    expect(gatherer.offers("ashland-supper-agreed")).toBe(false);
  });

  it("clears both types of spider before Aksel can complete the quest", () => {
    const game = new QuestPlaythrough(player());
    game.visit("aksel");
    game.kill("fight-forest-spider", greenwoods, 40);
    game.choose("web-offer", "web-request", "web-started");
    game.visit("aksel");
    expect(game.offers("web-finished")).toBe(false);
    game.kill("fight-giant-spider", greenwoods, 15);
    expect(game.offers("web-finished")).toBe(false);
    game.kill("fight-forest-spider", greenwoods, 40);
    game.choose("web-finished");
    expect(game.state.quests[web]?.status).toBe("completed");
    game.visit("aksel");
    expect(game.offers("web-finished")).toBe(false);
    expect(game.offers("web-offer")).toBe(false);
  });

  it("requires five newly forged pickaxes and leaves the player one spare", () => {
    const game = new QuestPlaythrough(player());
    game.visit("ragnhild");
    game.choose("pickaxe-offer", "pickaxe-request", "pickaxe-started");
    game.gain(
      "smith-iron-pickaxe",
      "production",
      "riverbend",
      "iron-pickaxe",
      4,
    );
    game.visit("ulf");
    expect(game.offers("pickaxe-delivered")).toBe(false);
    game.gain(
      "smith-iron-pickaxe",
      "production",
      "riverbend",
      "iron-pickaxe",
      1,
    );
    expect(game.offers("pickaxe-delivered")).toBe(true);
    game.choose("pickaxe-delivered");
    expect(game.bank("iron-pickaxe")).toBe(1);
    expect(game.state.quests[tools]?.status).toBe("completed");
    game.visit("ulf");
    expect(game.offers("pickaxe-delivered")).toBe(false);
  });

  it("accepts existing banked food and coal only for their intended quests", () => {
    const game = new QuestPlaythrough(player());
    game.visit("ylva");
    game.choose(
      "miners-supper",
      "miners-supper-request",
      "miners-supper-agreed",
    );
    game.visit("ylva");
    expect(game.offers("miners-supper-settled")).toBe(false);
    game.supply(hearth, "provisions");
    game.choose("miners-supper-settled");
    expect(game.bank("cooked-pike")).toBe(0);
    expect(game.bank("cloudberry-pie")).toBe(0);
    expect(game.state.quests[hearth]?.status).toBe("completed");

    game.visit("dagna");
    game.choose("cold-kiln-request", "cold-kiln-agreed");
    game.supply(kiln, "fuel");
    game.visit("dagna");
    game.choose("cold-kiln-settled");
    expect(game.bank("coal")).toBe(0);
    expect(game.state.quests[kiln]?.status).toBe("completed");
    game.visit("dagna");
    expect(game.offers("cold-kiln-settled")).toBe(false);
  });

  it("requires both catches to be made at Greywater Coast", () => {
    const game = new QuestPlaythrough(player());
    game.visit("bergit");
    game.choose(
      "coastal-catch",
      "coastal-catch-request",
      "coastal-catch-agreed",
    );
    game.gain("catch-herring", "gathering", cove, "raw-herring", 30);
    game.gain("catch-cod", "gathering", coast, "raw-cod", 20);
    game.visit("bergit");
    expect(game.offers("coastal-catch-settled")).toBe(false);
    game.gain("catch-herring", "gathering", coast, "raw-herring", 30);
    expect(game.offers("coastal-catch-settled")).toBe(true);
    game.choose("coastal-catch-settled");
    expect(game.bank("raw-herring")).toBe(50);
    expect(game.bank("raw-cod")).toBe(10);
    expect(game.state.quests[knot]?.status).toBe("completed");
  });

  it("allows the locket to drop after the crab quota and requires Siv's identification", () => {
    const game = new QuestPlaythrough(player());
    expect(game.eligibleLoot("giant-crab", locket)).toEqual([]);
    game.visit("siv");
    game.choose("locket-offer", "locket-request", "locket-started");
    expect(game.eligibleLoot("giant-crab", locket)).toEqual([10]);
    game.kill("fight-giant-crab", cove, 25);
    expect(game.stage(borrowed)).toBe("identify");
    expect(game.eligibleLoot("giant-crab", locket)).toEqual([10]);
    game.visit("siv");
    expect(game.offers("locket-examine")).toBe(false);
    game.supply(borrowed, "locket");
    game.visit("ingrid");
    expect(game.offers("locket-returned")).toBe(false);
    game.visit("siv");
    game.choose("locket-examine", "locket-owner");
    expect(game.stage(borrowed)).toBeUndefined();
    expect(game.bank(locket)).toBe(1);
    expect(game.eligibleLoot("giant-crab", locket)).toEqual([]);
    game.visit("ingrid");
    game.choose("locket-returned");
    expect(game.bank(locket)).toBe(0);
    expect(game.state.quests[borrowed]?.status).toBe("completed");
    game.visit("ingrid");
    expect(game.offers("locket-returned")).toBe(false);
  });

  it("does not allow an early locket drop to bypass the crab hunt", () => {
    const game = new QuestPlaythrough(player());
    game.visit("siv");
    game.choose("locket-offer", "locket-request", "locket-started");
    game.supply(borrowed, "locket");
    game.visit("siv");
    expect(game.offers("locket-examine")).toBe(false);
    game.kill("fight-giant-crab", cove, 24);
    expect(game.offers("locket-examine")).toBe(false);
    game.kill("fight-giant-crab", cove, 1);
    expect(game.offers("locket-examine")).toBe(true);
    game.choose("locket-examine", "locket-owner");
    game.visit("ingrid");
    game.choose("locket-returned");
    expect(game.state.quests[borrowed]?.status).toBe("completed");
  });

  it("requires newly gathered mushrooms from Mossveil Woods and consumes ten of each", () => {
    const game = new QuestPlaythrough(player());
    game.visit("linn");
    game.choose("fungi-offer", "fungi-request", "fungi-started");
    game.gain("gather-chanterelle", "gathering", woods, "chanterelle", 25);
    game.visit("linn");
    expect(game.offers("fungi-finished")).toBe(false);
    game.gain("gather-morel", "gathering", woods, "morel", 20);
    game.choose("fungi-finished");
    expect(game.bank("chanterelle")).toBe(15);
    expect(game.bank("morel")).toBe(10);
    expect(game.state.quests[forager]?.status).toBe("completed");
  });

  it("requires Sunniva's advice, fresh ashcaps and ten newly cooked stews", () => {
    const game = new QuestPlaythrough(player());
    game.visit("signy");
    game.choose(
      "ashland-supper",
      "ashland-supper-request",
      "ashland-supper-agreed",
    );
    game.gain("gather-ashcap", "gathering", hollow, "ashcap", 20);
    expect(game.stage(ash)).toBe("consulting");
    game.visit("sunniva");
    game.choose("ashcap-discussion", "ashcap-harvest", "ashcap-heard");
    expect(game.stage(ash)).toBe("ashcap");
    game.gain("gather-ashcap", "gathering", hollow, "ashcap", 20);
    expect(game.stage(ash)).toBe("prepare");
    game.visit("signy");
    expect(game.offers("ashland-supper-settled")).toBe(false);
    game.gain(
      "cook-ashcap-hunter-stew",
      "production",
      "reykdal",
      "ashcap-hunter-stew",
      10,
    );
    expect(game.offers("ashland-supper-settled")).toBe(true);
    game.choose("ashland-supper-settled");
    expect(game.bank("ashcap-hunter-stew")).toBe(0);
    expect(game.state.quests[ash]?.status).toBe("completed");
    game.visit("signy");
    expect(game.offers("ashland-supper-settled")).toBe(false);
  });
});
