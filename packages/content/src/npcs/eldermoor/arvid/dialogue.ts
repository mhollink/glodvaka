import type { DialogueDefinition } from "@glodvaka/domain";

export const arvidDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The work begins with the living tree, not the finished plank.",
      choices: [
        { text: "Do you know Sigrid?", nextNodeId: "conversation" },
        {
          text: "Where should I begin with the elderwood?",
          nextNodeId: "elderwood-sample-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "wood-older-than-memory",
              status: "active",
            },
          ],
        },
        {
          text: "I've cut the elderwood and worked the sample.",
          nextNodeId: "elderwood-sample-settled",
          requirements: [
            { kind: "quest-ready", questId: "wood-older-than-memory" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "We have traded timber for years. She understands that a good craftsperson should know where " +
        "their material comes from.",
      choices: [
        {
          text: "Svala taught me about ironwood. What is different about elderwood?",
          nextNodeId: "elderwood-sample",
          requirements: [
            {
              kind: "quest-status",
              questId: "wood-older-than-memory",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "grain-of-the-mountain",
              status: "completed",
            },
          ],
        },
        {
          text: "The elderwood was worth the trouble.",
          nextNodeId: "elderwood-sample-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "wood-older-than-memory",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Treat the timber with care.",
      choices: [],
    },

    "elderwood-sample": {
      text:
        "An ironwood plank tells you something about strength. Elderwood tells you something about " +
        "patience. Some people come here expecting the rarest timber to make the finest object, and " +
        "then ruin a good piece because they never learned how the grain behaves.",
      choices: [
        {
          text: "Could I work a small sample before making anything ambitious?",
          nextNodeId: "elderwood-sample-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "elderwood-sample-request": {
      text:
        "Chop twelve elderwood logs in Elderwild, then saw six into planks. Work slowly enough to " +
        "notice how they behave, rather than rushing toward a finished shield. At this stage the sample" +
        " itself is worth more to your understanding than whatever you might make from it.",
      choices: [
        {
          text: "I'll learn the timber before trying to make anything with it.",
          nextNodeId: "elderwood-sample-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "wood-older-than-memory",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "grain-of-the-mountain",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "wood-older-than-memory" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "elderwood-sample-agreed": {
      text:
        "Good. Elderwood takes considerable experience to cut and work. Come back after you've done " +
        "both; I don't expect the sample as payment. Keep it for the next thing you make.",
      choices: [],
    },

    "elderwood-sample-advice": {
      text:
        "Elderwild for the twelve logs, then a sawmill for the six planks. You'll need considerable " +
        "skill in Woodcutting and Woodworking. Try to compare the raw timber with the worked board.",
      choices: [
        {
          text: "I've cut the elderwood and worked the sample.",
          nextNodeId: "elderwood-sample-settled",
          requirements: [
            { kind: "quest-ready", questId: "wood-older-than-memory" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "elderwood-sample-settled": {
      text:
        "Now you see why some materials resist an impatient hand. Keep the wood. Sigrid and Svala would" +
        " appreciate knowing that their lessons carried you this far, though I suspect each would find " +
        "a different fault in my advice.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "wood-older-than-memory" }],
    },

    "elderwood-sample-afterwards": {
      text:
        "Good timber usually is, provided it teaches you something. The next time you work with birch " +
        "or oak, see whether you notice anything that you would have overlooked before.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
