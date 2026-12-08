import type { GameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { applyEffects } from "../progression/apply-effects";
import type { EffectContext } from "../progression/effect-context";
import { meetsRequirements } from "../progression/requirements";
import type { GameCommand } from "../simulation-types";

type NpcInteractionCommand = Extract<
  GameCommand,
  { type: "INTERACT_WITH_NPC" }
>;

export function interactWithNpc(
  state: GameSave,
  content: GameContent,
  command: NpcInteractionCommand,
): GameSave {
  const npc = Object.hasOwn(content.npcs, command.npcId)
    ? content.npcs[command.npcId]
    : undefined;

  if (!npc) {
    throw new Error(`Unknown NPC: ${command.npcId}`);
  }

  const isTraveling =
    state.standaloneTravel !== undefined ||
    (state.activeActivity?.status === "running" &&
      state.activeActivity.travel !== null);

  if (state.character.nodeId !== npc.nodeId || isTraveling) {
    throw new Error(`You must be present to speak to ${npc.name}.`);
  }

  const { dialogue } = npc;
  const context: EffectContext = { content, npcId: npc.id };

  // Opening a conversation.
  if (!command.choice) {
    const entry = Object.hasOwn(dialogue.nodes, dialogue.entryNodeId)
      ? dialogue.nodes[dialogue.entryNodeId]
      : undefined;

    if (!entry) {
      throw new Error("Invalid dialogue entry node.");
    }

    return applyEffects(state, entry.onEnter, context);
  }

  // Selecting a response.
  const { dialogueNodeId, choiceIndex } = command.choice;

  const node = Object.hasOwn(dialogue.nodes, dialogueNodeId)
    ? dialogue.nodes[dialogueNodeId]
    : undefined;

  const choice =
    Number.isSafeInteger(choiceIndex) && choiceIndex >= 0
      ? node?.choices[choiceIndex]
      : undefined;

  if (!choice) {
    throw new Error("Invalid dialogue choice.");
  }

  if (!meetsRequirements(state, choice.requirements, content)) {
    throw new Error("Dialogue requirements are not met.");
  }

  const nextNode = Object.hasOwn(dialogue.nodes, choice.nextNodeId)
    ? dialogue.nodes[choice.nextNodeId]
    : undefined;

  if (!nextNode) {
    throw new Error("Invalid dialogue destination.");
  }

  return applyEffects(
    applyEffects(state, choice.effects, context),
    nextNode.onEnter,
    context,
  );
}
