import type { DialogueDefinition } from "@glodvaka/domain";

export const tyrvaldDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is nothing here for a traveller who seeks an easy road.",
      choices: [
        {
          text: "Why do you remain here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Freydis and I once travelled together. We learned that some discoveries are better watched than pursued, and I have not forgotten that lesson.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
