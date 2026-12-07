import type {
  DialogueChoiceDefinition,
  DialogueNodeDefinition,
  GameSave,
} from "@glodvaka/domain";
import { meetsRequirements } from "../progression/requirements";

export interface AvailableDialogueChoice {
  readonly choice: DialogueChoiceDefinition;
  readonly choiceIndex: number;
}

export function getAvailableDialogueChoices(
  state: GameSave,
  node: DialogueNodeDefinition,
): readonly AvailableDialogueChoice[] {
  return node.choices
    .map((choice, choiceIndex) => ({
      choice,
      choiceIndex,
    }))
    .filter(({ choice }) => meetsRequirements(state, choice.requirements));
}
