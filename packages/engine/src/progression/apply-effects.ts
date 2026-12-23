import {
  depositBankItems,
  type EffectDefinition,
  type GameSave,
} from "@glodvaka/domain";
import { tryAddItems } from "../loot/store-loot";
import { completeQuest } from "../quests/complete-quest";
import { completeQuestObjective } from "../quests/complete-quest-objective";
import { startQuest } from "../quests/start-quest";
import type { EffectContext } from "./effect-context";

export function applyEffect(
  state: GameSave,
  effect: EffectDefinition,
  context: EffectContext,
): GameSave {
  switch (effect.kind) {
    case "start-quest":
      return startQuest(state, effect.questId, context);
    case "give-item": {
      const items = [{ itemId: effect.itemId, quantity: effect.quantity }];

      const backpack = tryAddItems(
        state.character.backpack,
        context.content,
        items,
      );

      if (backpack === null) {
        return {
          ...state,
          bank: depositBankItems(state.bank, items),
        };
      }

      return {
        ...state,
        character: {
          ...state.character,
          backpack,
        },
      };
    }
    case "complete-objective":
      return completeQuestObjective(
        state,
        effect.questId,
        effect.objectiveId,
        context,
      );
    case "complete-quest":
      return completeQuest(state, effect.questId, context);
    case "set-flag": {
      if (!effect.flagId.trim()) {
        throw new Error("Progression flag ID cannot be empty.");
      }

      if (
        Object.hasOwn(state.progressionFlags, effect.flagId) &&
        state.progressionFlags[effect.flagId] === true
      ) {
        return state;
      }

      return {
        ...state,
        progressionFlags: {
          ...state.progressionFlags,
          [effect.flagId]: true,
        },
      };
    }
  }
}

export function applyEffects(
  state: GameSave,
  effects: readonly EffectDefinition[] | undefined,
  context: EffectContext,
): GameSave {
  return (
    effects?.reduce(
      (current, effect) => applyEffect(current, effect, context),
      state,
    ) ?? state
  );
}
