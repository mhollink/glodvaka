import type { EffectDefinition } from "../progression/effect-definition";
import type { RequirementDefinition } from "../progression/requirement-definition";

export interface DialogueChoiceDefinition {
  readonly text: string;
  readonly nextNodeId: string;
  readonly requirements?: readonly RequirementDefinition[];
  readonly effects?: readonly EffectDefinition[];
}

export interface DialogueNodeDefinition {
  readonly text: string;
  readonly choices: readonly DialogueChoiceDefinition[];
  readonly onEnter?: readonly EffectDefinition[];
}

export interface DialogueDefinition {
  readonly entryNodeId: string;
  readonly nodes: Readonly<Record<string, DialogueNodeDefinition>>;
}
