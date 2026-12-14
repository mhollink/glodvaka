import type { DialogueDefinition } from "@glodvaka/domain";

export const bergthorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is no shortage of heat here, but a forge still needs good fuel.",
      choices: [
        {
          text: "Who needs the coal?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The smiths of Muspelgard, among others. Ivar takes his work seriously enough to notice when the supply falls short.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
