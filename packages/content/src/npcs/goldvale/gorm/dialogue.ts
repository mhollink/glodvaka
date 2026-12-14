import type { DialogueDefinition } from "@glodvaka/domain";

export const gormDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "If you have time to stand around, you have time to appreciate a good harvest.",
      choices: [
        {
          text: "Where does your wheat go?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "To Bodil's mill in Sunmead. Astrid has fed more hungry travellers with our grain than I could ever count.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
