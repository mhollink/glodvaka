import type { DialogueDefinition } from "@glodvaka/domain";

export const njalDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I am not going back down there. Not until someone knows what we uncovered.",
      choices: [
        {
          text: "What happened in the mine?",
          nextNodeId: "conversation",
        },
        {
          text: "How are you feeling now?",
          nextNodeId: "recovery",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "The rock gave way into an older passage. We heard something moving beyond it, and I was the last to make it back outside.",
      choices: [
        {
          text: "What did the passage look like?",
          nextNodeId: "passage",
        },
        {
          text: "Has anyone investigated since?",
          nextNodeId: "return",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    recovery: {
      text: "I can put weight on my leg again, which is an improvement. Bragi would tell me to rest, but sitting here gives me too much time to think about the men who were with me.",
      choices: [
        {
          text: "What did the passage look like?",
          nextNodeId: "passage",
        },
        {
          text: "Has anyone investigated since?",
          nextNodeId: "return",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    passage: {
      text: "It did not resemble the workings we had been digging. The walls were fitted stone, with shallow marks near an opening. I had time to notice that much before everyone began shouting.",
      choices: [
        {
          text: "Has anyone investigated since?",
          nextNodeId: "return",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    return: {
      text: "I have told people what I remember, but the accounts from the mine are muddled. Rurik might know whether the old passages have any relation to the ruins. I would rather wait for someone sensible than send another eager miner into trouble.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Mind your footing near the workings.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
