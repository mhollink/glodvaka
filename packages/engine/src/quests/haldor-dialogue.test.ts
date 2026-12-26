import { gameContent } from "@glodvaka/content";
import {
  countBankItem,
  createCharacter,
  createGameSave,
  experienceForLevel,
  type GameSave,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import {
  buyBackpackUpgrade,
  getBackpackUpgradeOffer,
} from "../merchants/backpack-upgrades";
import { getMerchantAccessError } from "../merchants/merchant-access";
import { getAvailableDialogueChoices } from "../npcs/dialogue-choices";
import { interactWithNpc } from "../npcs/npc-interaction";
import { getActiveQuestStage } from "./quest-stages";

const questId = "a-burden-worth-carrying";
const unlockFlag = "haldor-backpack-upgrades-unlocked";

function player(
  woodcutting = 15,
  woodworking = 5,
  tutorialFinished = true,
): GameSave {
  const character = createCharacter({
    id: "traveller",
    name: "Eira",
    locationId: "eldenvik",
    skills: Object.values(gameContent.skills),
  });
  const state = createGameSave({
    id: "haldor-quest-test",
    lastSimulatedAt: 1_790_000_000_000,
    randomState: 42,
    character: {
      ...character,
      skills: {
        ...character.skills,
        woodcutting: experienceForLevel(woodcutting),
        woodworking: experienceForLevel(woodworking),
      },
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

function choices(state: GameSave, nodeId: string) {
  const node = gameContent.npcs.haldor?.dialogue.nodes[nodeId];
  if (!node) throw new Error(`Missing Haldor dialogue node: ${nodeId}`);
  return getAvailableDialogueChoices(state, node, gameContent);
}

function offers(state: GameSave, nodeId: string, nextNodeId: string): boolean {
  return choices(state, nodeId).some(
    ({ choice }) => choice.nextNodeId === nextNodeId,
  );
}

function choose(
  state: GameSave,
  nodeId: string,
  ...destinations: string[]
): GameSave {
  for (const nextNodeId of destinations) {
    const match = choices(state, nodeId).find(
      ({ choice }) => choice.nextNodeId === nextNodeId,
    );
    if (!match)
      throw new Error(`Unavailable choice: ${nodeId} -> ${nextNodeId}`);
    state = interactWithNpc(state, gameContent, {
      type: "INTERACT_WITH_NPC",
      npcId: "haldor",
      choice: { dialogueNodeId: nodeId, choiceIndex: match.choiceIndex },
    });
    nodeId = nextNodeId;
  }
  return state;
}

describe("Haldor's quest dialogue", () => {
  it("explains the work without allowing players to bypass the prerequisites", () => {
    expect(offers(player(15, 5, false), "greeting", "pack-repairs")).toBe(
      false,
    );
    for (const state of [player(14, 5), player(15, 4)]) {
      expect(offers(state, "greeting", "pack-repairs")).toBe(true);
      expect(offers(state, "pack-repairs-request", "pack-repairs-agreed")).toBe(
        false,
      );
      expect(
        offers(state, "pack-repairs-questions", "pack-repairs-agreed"),
      ).toBe(false);
    }
    const ready = player();
    expect(offers(ready, "pack-repairs-request", "pack-repairs-agreed")).toBe(
      true,
    );
    expect(offers(ready, "pack-repairs-questions", "pack-repairs-agreed")).toBe(
      true,
    );
  });

  it("hands over each stage in order and unlocks trade and the free upgrade once", () => {
    const quest = gameContent.quests[questId];
    const merchant = gameContent.merchants["haldor-merchant"];
    if (!quest || !merchant)
      throw new Error("Missing Haldor quest or merchant");

    // Owning every material does not allow skipping any stage or handover.
    const materials = {
      "oak-plank": 50,
      flour: 100,
      feather: 250,
      cowhide: 50,
      "spider-silk": 75,
      "cloth-scraps": 100,
      "brass-ingot": 50,
    };
    for (const itemId of Object.keys(materials)) {
      expect(gameContent.items[itemId]).toBeDefined();
    }
    let state: GameSave = { ...player(), bank: { items: materials } };
    expect(getMerchantAccessError(state, gameContent, merchant)).not.toBeNull();

    state = choose(
      state,
      "greeting",
      "pack-repairs",
      "pack-repairs-request",
      "pack-repairs-agreed",
      "pack-repairs-advice",
    );
    expect(getActiveQuestStage(state, quest)?.id).toBe("repairs");
    expect(offers(state, "pack-repairs-advice", "pack-stock-delivered")).toBe(
      false,
    );
    expect(
      offers(state, "pack-repairs-advice", "pack-materials-delivered"),
    ).toBe(false);
    expect(offers(state, "greeting", "pack-repairs-settled")).toBe(false);

    state = choose(state, "pack-repairs-advice", "pack-timber-delivered");
    expect(countBankItem(state.bank, "oak-plank")).toBe(0);
    expect(getActiveQuestStage(state, quest)?.id).toBe("stock");
    expect(offers(state, "pack-repairs-advice", "pack-timber-delivered")).toBe(
      false,
    );

    state = choose(
      state,
      "greeting",
      "pack-repairs-advice",
      "pack-stock-delivered",
    );
    for (const itemId of ["flour", "feather", "cowhide"]) {
      expect(countBankItem(state.bank, itemId)).toBe(0);
    }
    expect(getActiveQuestStage(state, quest)?.id).toBe("backpack");
    expect(getMerchantAccessError(state, gameContent, merchant)).not.toBeNull();
    expect(state.progressionFlags[unlockFlag]).toBeUndefined();

    state = choose(
      state,
      "greeting",
      "pack-repairs-advice",
      "pack-materials-delivered",
    );
    for (const itemId of ["spider-silk", "cloth-scraps", "brass-ingot"]) {
      expect(countBankItem(state.bank, itemId)).toBe(0);
    }
    expect(
      offers(state, "pack-repairs-advice", "pack-materials-delivered"),
    ).toBe(false);
    expect(state.quests[questId]?.status).toBe("active");
    expect(state.progressionFlags[unlockFlag]).toBeUndefined();

    // A player can close the conversation and still claim the reward later.
    state = choose(state, "greeting", "pack-repairs-settled");
    expect(state.quests[questId]?.status).toBe("completed");
    expect(state.progressionFlags[unlockFlag]).toBe(true);
    expect(state.character.coins).toBe(1200);
    expect(getMerchantAccessError(state, gameContent, merchant)).toBeNull();
    expect(getBackpackUpgradeOffer(state, gameContent, merchant)).toMatchObject(
      {
        capacity: 20,
        price: 0,
        accessError: null,
      },
    );

    state = buyBackpackUpgrade(state, gameContent, merchant.id, 20);
    expect(state.character.backpack.capacity).toBe(20);
    expect(state.character.coins).toBe(1200);
    expect(offers(state, "greeting", "pack-repairs")).toBe(false);
    expect(offers(state, "greeting", "pack-repairs-settled")).toBe(false);
    expect(offers(state, "greeting", "pack-repairs-afterwards")).toBe(true);
  });
});
