import type { DialogueDefinition } from "@glodvaka/domain";

export const sigrunDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Don't go too close to the water. Not until you know what waits there.",
      choices: [
        {
          text: "Runa sent me. What happened here?",
          nextNodeId: "survivor-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "survivor",
            },
          ],
        },
        {
          text: "Is there anything else I ought to know?",
          nextNodeId: "survivor-finished",
          requirements: [
            { kind: "quest-ready", questId: "what-the-sea-keeps" },
          ],
          effects: [{ kind: "complete-quest", questId: "what-the-sea-keeps" }],
        },
        {
          text: "What will you do now?",
          nextNodeId: "survivor-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "completed",
            },
          ],
        },
        {
          text: "Who are you?",
          nextNodeId: "conversation",
        },
        {
          text: "I'll be careful.",
          nextNodeId: "farewell",
        },
      ],
    },
    conversation: {
      text:
        "Sigrun. I used to sail the coastal routes, before my boat was broken against these " +
        "stones. For now I keep watch over those who made it back to shore.",
      choices: [
        {
          text: "Runa asked me to hear your story.",
          nextNodeId: "survivor-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "survivor",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "survivor-discussion": {
      text:
        "At first I thought they were people struggling in the shallows. Then I saw the armour, " +
        "the rotten cloth, the faces that looked as though the sea had held them for years. " +
        "They came ashore together, not as people who had lost their way.",
      choices: [
        {
          text: "Were they following someone?",
          nextNodeId: "survivor-seers",
        },
        {
          text: "How did you get away?",
          nextNodeId: "survivor-escape",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "survivor-escape": {
      text:
        "We left the boat and took shelter beyond the stones. One of the crew saw a figure " +
        "standing apart from the rest, making gestures. The others seemed to turn together " +
        "whenever it moved.",
      choices: [
        {
          text: "Tell me about that figure.",
          nextNodeId: "survivor-seers",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "survivor-seers": {
      text:
        "There were warriors among them, but there were other figures too. They raised their " +
        "hands, and the warriors seemed to heed them. I cannot swear what they were doing, only " +
        "that the drowned did not move like a mindless crowd. Knut should hear about this.",
      choices: [
        {
          text: "I'll make sure Knut and Vidar hear your account.",
          nextNodeId: "survivor-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "survivor",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "what-the-sea-keeps",
              objectiveId: "survivor",
            },
          ],
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "survivor-heard": {
      text:
        "Thank you for listening. Runa told me you helped put the harbour back in order. I've " +
        "something that may be useful to you, if you intend to travel these shores again.",
      choices: [
        {
          text: "I'm glad I could help the crews.",
          nextNodeId: "survivor-finished",
          requirements: [
            { kind: "quest-ready", questId: "what-the-sea-keeps" },
          ],
          effects: [{ kind: "complete-quest", questId: "what-the-sea-keeps" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "survivor-finished": {
      text:
        "Take these Seafarer's Boots. They have seen more than one storm and kept me on my " +
        "feet. Find Knut at Skjoldvik and tell him what you've learned. He'll know how to " +
        "prepare the watch before you take on the drowned.",
      choices: [
        {
          text: "I'll speak to Knut.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "survivor-after": {
      text:
        "As long as the ships keep returning, we have something to hope for. Knut in Skjoldvik " +
        "can organise the watch. I will stay with the survivors for now.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    farewell: {
      text: "Watch your footing, and keep away from the rising tide.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
