import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import type { EffectContext } from "../progression/effect-context";

export function resolveQuest(
  questId: string,
  context: EffectContext,
): QuestDefinition {
  const quest = Object.hasOwn(context.content.quests, questId)
    ? context.content.quests[questId]
    : undefined;
  if (!quest) throw new Error(`Unknown quest: ${questId}`);
  return quest;
}

export function assertQuestInteraction(
  state: GameSave,
  context: EffectContext,
  expectedNpcId: string,
): void {
  const { content, npcId } = context;
  if (npcId !== expectedNpcId)
    throw new Error("Invalid NPC for this quest interaction.");
  const npc = Object.hasOwn(content.npcs, expectedNpcId)
    ? content.npcs[expectedNpcId]
    : undefined;
  if (!npc) throw new Error(`Unknown quest NPC: ${expectedNpcId}`);
  const isTraveling =
    state.standaloneTravel !== undefined ||
    (state.activeActivity?.status === "running" &&
      state.activeActivity.travel !== null);
  if (state.character.nodeId !== npc.nodeId || isTraveling) {
    throw new Error(`You must be present to speak to ${npc.name}.`);
  }
}
