import type { DialogueDefinition } from "@glodvaka/domain";

export const geirDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You learn to respect a load of stone after carrying one yourself.",
      choices: [
        {
          text: "Who needs all this stone?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Craftsmen, mostly. The old buildings in Ironridge also remind us that stone can outlast the people who first worked it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
