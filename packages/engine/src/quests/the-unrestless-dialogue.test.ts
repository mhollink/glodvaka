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

const dead = "the-dead-shall-rest";
const rites = "forgotten-rites";
const echoes = "echoes-of-the-fallen";
const sea = "what-the-sea-keeps";
const tide = "beneath-the-tide";
const burialRune = "fragment-of-a-burial-rune";
const runestone = "waterlogged-runestone";
const barrow = "goldvale-old-barrow";
const drownedBarrow = "westshore-drowned-barrow";

function player(level = 50, tutorialFinished = true): GameSave {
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
class Investigation {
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

describe("The Unrestless", () => {
  it("requires the Goldvale introduction and does not offer later quests early", () => {
    const newcomer = new Investigation(player(50, false));
    newcomer.visit("vidar");
    expect(newcomer.offers("unrestless")).toBe(false);

    const initiated = new Investigation(player(50));
    initiated.visit("vidar");
    initiated.choose("unrestless");
    expect(initiated.offers("dead-topic")).toBe(true);
    expect(initiated.offers("rites-topic")).toBe(false);
    expect(initiated.offers("echoes-topic")).toBe(false);
    initiated.visit("knut");
    expect(initiated.offers("drowned-duty")).toBe(false);
    expect(initiated.eligibleLoot("draugar", burialRune)).toEqual([]);
    expect(initiated.eligibleLoot("drowned-seer", runestone)).toEqual([]);
  });

  it("completes all five quests and awards both unique rewards exactly once", () => {
    const game = new Investigation(player());
    game.visit("vidar");
    game.choose(
      "unrestless",
      "dead-topic",
      "dead-offer",
      "dead-started",
      "dead-progress",
    );
    expect(game.stage(dead)).toBe("repairing-crypts");
    game.kill("fight-zombie", barrow, 100);
    expect(game.stage(dead)).toBe("repairing-crypts");
    game.supply(dead, "repairs");
    game.choose("dead-repaired", "dead-progress");
    expect(game.bank("birch-plank")).toBe(0);
    expect(game.stage(dead)).toBe("back-to-rest");
    expect(game.offers("dead-finished")).toBe(false);
    game.kill("fight-zombie", barrow, 100);
    game.supply(dead, "remains");
    game.choose("dead-finished");
    expect(game.state.quests[dead]?.status).toBe("completed");
    expect(game.bank("amulet-of-quiet-rest")).toBe(1);
    expect(game.bank("bones")).toBe(0);

    game.visit("vidar");
    game.choose("unrestless", "dead-topic");
    expect(game.offers("dead-progress")).toBe(false);
    game.choose("unrestless", "rites-topic", "rites-offer", "rites-started");
    game.supply(rites, "herbs");
    game.visit("vidar");
    game.choose("unrestless", "rites-topic", "rites-progress");
    expect(game.offers("rites-herbs")).toBe(false);
    game.visit("hrothgar");
    game.choose("rites-discussion", "rites-witness", "rites-heard");
    expect(game.stage(rites)).toBe("preparing-ceremony");
    game.visit("vidar");
    game.choose(
      "unrestless",
      "rites-topic",
      "rites-progress",
      "rites-herbs",
      "rites-progress",
    );
    expect(game.bank("yarrow")).toBe(0);
    game.supply(rites, "bones");
    game.choose(
      "rites-finished",
      "echoes-topic",
      "echoes-offer",
      "echoes-started",
    );
    expect(game.state.quests[rites]?.status).toBe("completed");
    expect(game.stage(echoes)).toBe("preparing-against-dead");
    expect(game.eligibleLoot("draugar", burialRune)).toEqual([]);
    game.kill("fight-draugar", barrow, 200);
    game.visit("ragnar");
    game.choose("conversation", "draugar-watch");
    expect(game.offers("draugar-watch-ready")).toBe(false);
    game.supply(echoes, "provisions");
    game.choose("draugar-watch-ready");
    expect(game.bank("iron-mail-shirt")).toBe(0);
    expect(game.eligibleLoot("draugar", burialRune)).toEqual([100]);
    game.kill("fight-draugar", barrow, 200);
    expect(game.stage(echoes)).toBe("back-to-sleep");
    expect(game.eligibleLoot("draugar", burialRune)).toEqual([100]);
    game.visit("vidar");
    game.choose("unrestless", "echoes-topic", "echoes-progress");
    expect(game.offers("echoes-finished")).toBe(false);
    game.supply(echoes, "fragment");
    game.choose("echoes-finished", "sea-topic", "sea-offer", "sea-started");
    expect(game.state.quests[echoes]?.status).toBe("completed");
    expect(game.bank(burialRune)).toBe(0);
    expect(game.eligibleLoot("draugar", burialRune)).toEqual([]);

    game.visit("sigrun");
    expect(game.offers("survivor-discussion")).toBe(false);
    game.visit("runa");
    game.choose("sea-discussion", "sea-witness", "sea-heard", "sea-progress");
    game.supply(sea, "shipments");
    game.choose("sea-supplied");
    expect(game.bank("raw-herring")).toBe(0);
    game.visit("sigrun");
    game.choose("survivor-discussion", "survivor-seers", "survivor-heard");
    // Interruption after the conversation must not lose the reward.
    game.visit("sigrun");
    game.choose("survivor-finished");
    expect(game.state.quests[sea]?.status).toBe("completed");
    expect(game.bank("seafarers-boots")).toBe(1);
    game.visit("sigrun");
    expect(game.offers("survivor-finished")).toBe(false);

    game.visit("knut");
    game.choose(
      "drowned-duty",
      "tide-offer",
      "tide-watch-started",
      "tide-watch-progress",
    );
    expect(game.eligibleLoot("drowned-seer", runestone)).toEqual([]);
    game.supply(tide, "supplies");
    game.choose("tide-watch-ready");
    expect(game.bank("steel-long-sword")).toBe(0);
    expect(game.eligibleLoot("drowned-seer", runestone)).toEqual([20]);
    game.kill("fight-drowned-seer", drownedBarrow, 100);
    expect(game.stage(tide)).toBe("breaking-the-tide");
    game.kill("fight-drowned-warrior", drownedBarrow, 300);
    expect(game.stage(tide)).toBe("comparing-runes");
    expect(game.eligibleLoot("drowned-seer", runestone)).toEqual([20]);
    game.visit("vidar");
    game.choose("unrestless", "tide-topic", "tide-progress");
    expect(game.offers("tide-stone")).toBe(false);
    expect(game.offers("tide-compared")).toBe(false);
    game.supply(tide, "runestone");
    game.choose("tide-stone", "tide-compared");
    expect(game.bank(runestone)).toBe(0);
    expect(game.eligibleLoot("drowned-seer", runestone)).toEqual([]);
    game.visit("vidar");
    game.choose("unrestless", "tide-topic", "tide-progress", "tide-finished");
    expect(game.state.quests[tide]?.status).toBe("completed");
    expect(game.bank("amulet-of-quiet-rest")).toBe(1);
    expect(game.bank("seafarers-boots")).toBe(1);
    expect(game.eligibleLoot("drowned-seer", runestone)).toEqual([]);
    game.visit("vidar");
    game.choose("unrestless", "tide-topic");
    expect(game.offers("tide-progress")).toBe(false);
  });

  it("uses the highest new material requirements without skipping quest prerequisites", () => {
    const base = player(20);
    const trained = new Investigation({
      ...base,
      quests: {
        ...base.quests,
        [dead]: {
          status: "completed",
          startedAt: 0,
          completedAt: 0,
          objectiveProgress: {},
        },
        [rites]: {
          status: "completed",
          startedAt: 0,
          completedAt: 0,
          objectiveProgress: {},
        },
      },
    });
    trained.visit("vidar");
    trained.choose("unrestless", "echoes-topic", "echoes-offer");
    expect(trained.offers("echoes-started")).toBe(false);

    const coastalPlayer = player(39);
    const coastal = new Investigation({
      ...coastalPlayer,
      quests: {
        ...coastalPlayer.quests,
        [sea]: {
          status: "completed",
          startedAt: 0,
          completedAt: 0,
          objectiveProgress: {},
        },
      },
    });
    coastal.visit("knut");
    coastal.choose("drowned-duty", "tide-offer");
    expect(coastal.offers("tide-watch-started")).toBe(false);
  });

  it("defines unique equipment at the intended early and midgame tiers", () => {
    const amulet = gameContent.items["amulet-of-quiet-rest"];
    const boots = gameContent.items["seafarers-boots"];
    expect(amulet?.value).toBeUndefined();
    expect(boots?.value).toBeUndefined();
    expect(amulet?.tier).toBe(2);
    expect(boots?.tier).toBe(3);
    expect(amulet?.equipment).toMatchObject({
      kind: "wearable",
      slot: "neck",
      requirements: [{ skillId: "constitution", level: 15 }],
    });
    expect(boots?.equipment).toMatchObject({
      kind: "wearable",
      slot: "boots",
      requirements: [{ skillId: "defense", level: 30 }],
    });
  });
});
