import type { GameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { applyEffects } from "../progression/apply-effects";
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
  const npc = content.npcs[command.npcId];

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

  // Opening a conversation.
  if (!command.choice) {
    const entry = Object.hasOwn(dialogue.nodes, dialogue.entryNodeId)
      ? dialogue.nodes[dialogue.entryNodeId]
      : undefined;

    if (!entry) {
      throw new Error("Invalid dialogue entry node.");
    }

    return applyEffects(state, entry.onEnter);
  }

  // Selecting a response.
  const { dialogueNodeId, choiceIndex } = command.choice;

  const node = Object.hasOwn(dialogue.nodes, dialogueNodeId)
    ? dialogue.nodes[dialogueNodeId]
    : undefined;

  const choice = node?.choices[choiceIndex];

  if (!choice) {
    throw new Error("Invalid dialogue choice.");
  }

  if (!meetsRequirements(state, choice.requirements)) {
    throw new Error("Dialogue requirements are not met.");
  }

  const nextNode = Object.hasOwn(dialogue.nodes, choice.nextNodeId)
    ? dialogue.nodes[choice.nextNodeId]
    : undefined;

  if (!nextNode) {
    throw new Error("Invalid dialogue destination.");
  }

  return applyEffects(applyEffects(state, choice.effects), nextNode.onEnter);
}
