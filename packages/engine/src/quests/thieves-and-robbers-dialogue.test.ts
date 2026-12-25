import { gameContent } from "@glodvaka/content";
import {
  countBankItem,
  createCharacter,
  createGameSave,
  depositBankItems,
  experienceForLevel,
  type GameSave,
  type ItemQuantity,
  type NpcDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { getAvailableDialogueChoices } from "../npcs/dialogue-choices";
import { interactWithNpc } from "../npcs/npc-interaction";
import { getActiveQuestStage } from "./quest-stages";
import { recordQuestActivityProgress } from "./record-quest-activity-progress";

const tutorial = "trouble-in-the-pasture";
const honour = "honour-among-thieves";
const serpent = "the-serpents-head";
const storm = "the-gathering-storm";
const haven = "no-safe-haven";

function completed() {
  return {
    status: "completed",
    startedAt: 0,
    completedAt: 0,
    objectiveProgress: {},
  } as const;
}

function player(skillLevel = 40): GameSave {
  const character = createCharacter({
    id: "watch-recruit",
    name: "Eira",
    locationId: "eldenvik",
    skills: Object.values(gameContent.skills),
  });
  return createGameSave({
    id: "watch-campaign",
    lastSimulatedAt: 1_790_000_000_000,
    randomState: 42,
    character: {
      ...character,
      skills: Object.fromEntries(
        Object.keys(character.skills).map((id) => [
          id,
          experienceForLevel(skillLevel),
        ]),
      ),
    },
  });
}

/** Drive real NPC choices, with travel, supplies and encounters arranged by the test. */
class Campaign {
  state: GameSave;
  private npc?: NpcDefinition;
  private nodeId = "";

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

  deposit(...items: ItemQuantity[]): void {
    this.state = {
      ...this.state,
      bank: depositBankItems(this.state.bank, items),
    };
  }

  supply(questId: string, objectiveId: string): void {
    const objective = gameContent.quests[questId]?.objectives.find(
      (entry) => entry.id === objectiveId,
    );
    if (objective?.kind !== "deliver-items")
      throw new Error(`Missing delivery: ${questId}:${objectiveId}`);
    this.deposit(...objective.items);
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
}

describe("Thieves and Robbers dialogue", () => {
  it("only starts quests after the tutorial, preceding quests and skill requirements", () => {
    const campaign = new Campaign(player(1));
    campaign.visit("ragnar");
    expect(campaign.offers("watch-business")).toBe(false);

    campaign.state = { ...campaign.state, quests: { [tutorial]: completed() } };
    campaign.visit("ragnar");
    campaign.choose("watch-business");
    expect(campaign.offers("honour-offer")).toBe(true);
    expect(campaign.offers("serpent-offer")).toBe(false);

    campaign.visit("knut");
    expect(campaign.offers("storm-offer")).toBe(false);

    campaign.state = {
      ...campaign.state,
      quests: {
        ...campaign.state.quests,
        [honour]: completed(),
        [serpent]: completed(),
      },
    };
    campaign.visit("knut");
    campaign.choose("storm-offer", "storm-reasons", "storm-request");
    expect(campaign.offers("storm-agreed")).toBe(false);
    expect(campaign.offers("storm-readiness")).toBe(true);

    campaign.state = {
      ...campaign.state,
      quests: { ...campaign.state.quests, [storm]: completed() },
    };
    campaign.visit("knut");
    campaign.choose("haven-offer");
    expect(campaign.offers("haven-agreed")).toBe(false);
    expect(campaign.offers("haven-readiness")).toBe(true);
  });

  it.each([
    ["supplies", "repairs"],
    ["repairs", "supplies"],
  ] as const)(
    "completes both parallel deliveries in order %s, %s",
    (first, second) => {
      const initial = player();
      const campaign = new Campaign({
        ...initial,
        quests: { [tutorial]: completed() },
      });
      campaign.visit("ragnar");
      campaign.choose(
        "watch-business",
        "honour-offer",
        "honour-reasons",
        "honour-request",
        "honour-agreed",
        "honour-progress",
      );

      const destination = {
        supplies: "honour-supplies-delivered",
        repairs: "honour-repairs-delivered",
      };
      expect(campaign.offers(destination[first])).toBe(false);
      campaign.supply(honour, first);
      campaign.choose(destination[first], "honour-progress");
      expect(campaign.offers(destination[first])).toBe(false);
      expect(campaign.stage(honour)).toBe("preparations");
      expect(campaign.offers("honour-camp")).toBe(false);
      campaign.supply(honour, second);
      campaign.choose(destination[second], "honour-progress");
      expect(campaign.stage(honour)).toBe("camp");
      expect(campaign.offers("honour-camp")).toBe(true);
      expect(campaign.bank("brass-long-sword")).toBe(0);
      expect(campaign.bank("bread")).toBe(0);
      expect(campaign.bank("birch-plank")).toBe(0);
    },
  );

  it("plays the entire questline without early completion or duplicate rewards", () => {
    const initial = player();
    const campaign = new Campaign({
      ...initial,
      quests: { [tutorial]: completed() },
    });

    campaign.visit("ragnar");
    campaign.choose(
      "watch-business",
      "honour-offer",
      "honour-request",
      "honour-agreed",
      "honour-progress",
    );
    campaign.supply(honour, "supplies");
    campaign.supply(honour, "repairs");
    campaign.choose(
      "honour-supplies-delivered",
      "honour-progress",
      "honour-repairs-delivered",
      "honour-progress",
    );
    expect(campaign.offers("honour-settled")).toBe(false);
    campaign.kill("fight-outlaw", "goldvale-outlaw-camp", 100);
    campaign.choose(
      "honour-settled",
      "serpent-offer",
      "serpent-request",
      "serpent-agreed",
      "serpent-progress",
    );
    expect(campaign.state.quests[honour]?.status).toBe("completed");

    campaign.supply(serpent, "prepare");
    campaign.choose(
      "serpent-patrol-ready",
      "serpent-dispatch",
      "serpent-progress",
    );
    expect(campaign.offers("serpent-settled")).toBe(false);
    campaign.supply(serpent, "dispatch");
    campaign.choose("serpent-settled", "westshore-referral");
    expect(campaign.state.quests[serpent]?.status).toBe("completed");
    expect(campaign.bank("outlaw-dispatch")).toBe(0);
    expect(campaign.bank("serpents-bane")).toBe(1);

    campaign.visit("knut");
    campaign.choose(
      "storm-offer",
      "storm-request",
      "storm-agreed",
      "storm-progress",
    );
    campaign.supply(storm, "preparing");
    campaign.choose(
      "storm-supplies-delivered",
      "storm-landing",
      "storm-progress",
    );
    campaign.kill("fight-coastal-raider", "westshore-raiders-landing", 100);
    expect(campaign.stage(storm)).toBe("landing");
    campaign.kill("fight-raider-archer", "westshore-raiders-landing", 60);
    expect(campaign.stage(storm)).toBe("manifest");
    campaign.choose("storm-manifest", "storm-progress");
    const beforeManifest = campaign.state;
    campaign.supply(storm, "manifest");
    expect(campaign.offers("storm-settled")).toBe(false);
    campaign.state = beforeManifest;
    campaign.kill("fight-raider-captain", "westshore-raiders-landing", 20);
    expect(campaign.offers("storm-settled")).toBe(false);
    campaign.supply(storm, "manifest");
    campaign.choose("storm-settled", "haven-offer", "haven-agreed");
    expect(campaign.state.quests[storm]?.status).toBe("completed");
    expect(campaign.bank("raider-cargo-manifest")).toBe(0);

    campaign.visit("ragnar");
    campaign.supply(haven, "preparing");
    campaign.choose("watch-business", "mountain-progress");
    expect(campaign.offers("mountain-supplies-delivered")).toBe(false);
    campaign.choose("mountain-council");
    expect(campaign.stage(haven)).toBe("discuss-next-steps");
    campaign.choose("mountain-supplies", "mountain-progress");
    campaign.choose(
      "mountain-supplies-delivered",
      "mountain-first-attack",
      "mountain-progress",
    );
    campaign.kill("fight-mountain-bandit", "ironridge-broken-pick-mine", 250);
    expect(campaign.stage(haven)).toBe("resupplying");
    expect(campaign.offers("mountain-settled")).toBe(false);
    // Further kills before reprovisioning do not count towards the final push.
    campaign.kill("fight-mountain-bandit", "ironridge-broken-pick-mine", 100);
    campaign.supply(haven, "reprovision");
    campaign.choose(
      "mountain-resupplied",
      "mountain-final",
      "mountain-progress",
    );
    expect(campaign.offers("mountain-settled")).toBe(false);
    campaign.kill("fight-mountain-bandit", "ironridge-broken-pick-mine", 100);
    campaign.choose(
      "mountain-settled",
      "mountain-afterwards",
      "watch-business",
    );
    expect(campaign.state.quests[haven]?.status).toBe("completed");
    expect(campaign.bank("shield-of-the-watch")).toBe(1);
    expect(campaign.state.character.coins).toBe(80_500);
    expect(campaign.offers("mountain-progress")).toBe(false);
    expect(campaign.offers("honour-offer")).toBe(false);
    expect(campaign.offers("serpent-offer")).toBe(false);

    campaign.visit("knut");
    expect(campaign.offers("storm-offer")).toBe(false);
    expect(campaign.offers("haven-offer")).toBe(false);
    campaign.choose("haven-afterwards");
    expect(campaign.bank("shield-of-the-watch")).toBe(1);
    expect(campaign.bank("serpents-bane")).toBe(1);
    expect(campaign.state.character.coins).toBe(80_500);
  });
});
