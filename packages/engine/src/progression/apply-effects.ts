import type { EffectDefinition, GameSave } from "@glodvaka/domain";

export function applyEffect(
  state: GameSave,
  effect: EffectDefinition,
): GameSave {
  switch (effect.kind) {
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
  effects?: readonly EffectDefinition[],
): GameSave {
  return (
    effects?.reduce((current, effect) => applyEffect(current, effect), state) ??
    state
  );
}
