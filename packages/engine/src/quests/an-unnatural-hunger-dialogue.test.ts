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

const wolves = "wolves-at-the-gate";
const nature = "against-their-nature";
const frost = "howls-in-the-frost";
const roots = "beneath-the-roots";
const wilds = "the-twisted-wilds";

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

describe("An Unnatural Hunger", () => {
  it("requires the Goldvale introduction and ironworking skills", () => {
    const newcomer = new Investigation(player(50, false));
    newcomer.visit("ragnar");
    newcomer.choose("conversation");
    expect(newcomer.offers("daylight-wolves")).toBe(false);

    const inexperienced = new Investigation(player(14));
    inexperienced.visit("ragnar");
    inexperienced.choose("conversation", "daylight-wolves", "wolves-offer");
    expect(inexperienced.offers("wolves-agreed")).toBe(false);
    inexperienced.choose("wolves-readiness");
    expect(inexperienced.offers("wolves-agreed")).toBe(false);
  });

  it("completes all five quests in order and awards the gloves exactly once", () => {
    const game = new Investigation(player());
    game.visit("ragnar");
    game.choose(
      "conversation",
      "daylight-wolves",
      "wolves-offer",
      "wolves-agreed",
      "wolves-progress",
    );
    expect(game.stage(wolves)).toBe("fortifications");
    game.kill("fight-grey-wolf", "goldvale-wolf-clearing", 75);
    expect(game.stage(wolves)).toBe("fortifications");
    expect(game.offers("wolves-reported")).toBe(false);
    game.supply(wolves, "fortify");
    game.choose("wolves-fortified", "wolves-progress");
    expect(game.bank("birch-plank")).toBe(0);
    expect(game.bank("iron-ingot")).toBe(0);
    game.kill("fight-grey-wolf", "goldvale-wolf-clearing", 75);
    game.choose("wolves-reported", "wolves-referral");
    expect(game.stage(wolves)).toBe("evidence");

    game.visit("renfri");
    game.supply(wolves, "fangs");
    expect(game.offers("renfri-conclusion")).toBe(false);
    game.choose("renfri-wolves", "renfri-fangs");
    // Completion remains reachable if the player leaves after discussing evidence.
    game.visit("renfri");
    game.choose("renfri-conclusion", "samples-offer", "samples-request");
    expect(game.bank("wolf-fang")).toBe(0);
    expect(game.state.quests[wolves]?.status).toBe("completed");
    game.choose("samples-agreed", "samples-progress");
    game.supply(nature, "samples");
    game.choose("samples-examined", "samples-north");

    game.visit("sven");
    game.choose("hunger-business", "sven-compare", "sven-compared");
    game.visit("sven");
    game.choose("hunger-business", "sven-compare-settled", "frost-offer");
    expect(game.state.quests[nature]?.status).toBe("completed");
    game.choose("frost-request", "frost-agreed", "frost-progress");
    expect(game.eligibleLoot("frost-wolf", "tainted-frost-fang")).toEqual([]);
    game.supply(frost, "support");
    game.choose("frost-supplied", "frost-progress");
    expect(game.eligibleLoot("frost-wolf", "tainted-frost-fang")).toEqual([20]);
    game.kill("fight-frost-wolf", "frosthollow-rimewood-forest", 150);
    expect(game.stage(frost)).toBe("evidence");
    expect(game.offers("frost-settled")).toBe(false);
    expect(game.eligibleLoot("frost-wolf", "tainted-frost-fang")).toEqual([20]);
    game.supply(frost, "fang");
    game.choose("frost-settled", "frost-referral");
    expect(game.bank("tainted-frost-fang")).toBe(0);
    expect(game.eligibleLoot("frost-wolf", "tainted-frost-fang")).toEqual([]);

    game.visit("yrsa");
    game.choose("root-offer", "root-questions", "root-agreed");
    expect(game.stage(roots)).toBe("seeking-answers");
    game.visit("alva");
    game.choose("corruption-business", "roots-consult", "roots-samples");
    game.supply(roots, "samples");
    game.choose("roots-progress", "roots-samples-delivered", "roots-fragments");
    game.supply(roots, "fragments");
    game.choose(
      "roots-progress",
      "roots-fragments-delivered",
      "roots-progress",
    );
    expect(game.offers("roots-settled")).toBe(false);
    game.choose("roots-findings", "roots-settled", "wilds-offer");
    expect(game.state.quests[roots]?.status).toBe("completed");

    game.choose("wilds-request", "wilds-agreed", "wilds-progress");
    expect(game.eligibleLoot("corrupted-wolf", "corrupted-heart")).toEqual([]);
    game.supply(wilds, "prepare");
    game.choose("wilds-supplied", "wilds-progress");
    expect(game.eligibleLoot("corrupted-wolf", "corrupted-heart")).toEqual([
      180,
    ]);
    const beforeHeart = game.state;
    game.supply(wilds, "heart");
    expect(game.offers("wilds-settled")).toBe(false);
    game.state = beforeHeart;
    game.kill("fight-corrupted-wolf", "eldermoor-duskgrove", 300);
    expect(game.offers("wilds-settled")).toBe(false);
    expect(game.stage(wilds)).toBe("corrupted-wolves");
    expect(game.eligibleLoot("corrupted-wolf", "corrupted-heart")).toEqual([
      180,
    ]);
    game.supply(wilds, "heart");
    game.choose("wilds-settled", "wilds-afterwards", "corruption-business");
    expect(game.state.quests[wilds]?.status).toBe("completed");
    expect(game.state.character.coins).toBe(131_000);
    expect(game.bank("corrupted-heart")).toBe(0);
    expect(game.bank("rootwardens-grips")).toBe(1);
    expect(game.eligibleLoot("corrupted-wolf", "corrupted-heart")).toEqual([]);
    expect(game.offers("wilds-offer")).toBe(false);
    expect(game.offers("wilds-progress")).toBe(false);
    game.visit("alva");
    game.choose("corruption-business", "wilds-afterwards");
    expect(game.bank("rootwardens-grips")).toBe(1);
    expect(game.state.character.coins).toBe(131_000);
  });

  it("rewards unique tier-four gloves with exceptional magic defense", () => {
    const gloves = gameContent.items["rootwardens-grips"];
    expect(gloves?.tier).toBe(4);
    expect(gloves?.value).toBeUndefined();
    expect(gloves?.equipment).toMatchObject({
      kind: "wearable",
      slot: "gloves",
      requirements: [{ skillId: "defense", level: 40 }],
      bonuses: { defense: { melee: 8, ranged: 7, magic: 15 } },
    });
    const finalQuest = gameContent.quests[wilds];
    expect(finalQuest?.rewards.items).toEqual([
      { itemId: "rootwardens-grips", quantity: 1 },
    ]);
  });
});
