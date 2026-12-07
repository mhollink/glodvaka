import type { GameSave, RequirementDefinition } from "@glodvaka/domain";

export function meetsRequirement(
  state: GameSave,
  requirement: RequirementDefinition,
): boolean {
  switch (requirement.kind) {
    case "flag":
      return (
        Object.hasOwn(state.progressionFlags, requirement.flagId) &&
        state.progressionFlags[requirement.flagId] === true
      );
  }
}

export function meetsRequirements(
  state: GameSave,
  requirements?: readonly RequirementDefinition[],
): boolean {
  return (
    requirements?.every((requirement) =>
      meetsRequirement(state, requirement),
    ) ?? true
  );
}
