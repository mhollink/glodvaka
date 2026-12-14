import type { DialogueDefinition } from "@glodvaka/domain";

export const solveigDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A harbour runs on schedules, patience and a healthy distrust of the weather.",
      choices: [
        {
          text: "What passes through Northport?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Fish, timber, provisions and more stories than cargo. Magnus knows the coast better than most captains who berth here.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
