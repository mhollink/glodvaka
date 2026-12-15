import type { DialogueDefinition } from "@glodvaka/domain";

export const sigurdDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The mountain will still be there tomorrow. No need to hurry into trouble.",
      choices: [
        { text: "Which places should I avoid?", nextNodeId: "conversation" },
        {
          text: "How should I approach the cavern?",
          nextNodeId: "cavern-expedition-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "active",
            },
          ],
        },
        {
          text: "The trolls and wraiths have been dealt with.",
          nextNodeId: "cavern-expedition-settled",
          requirements: [{ kind: "quest-ready", questId: "the-white-silence" }],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Winterfang Cavern has a poor reputation, and the old stories about Jotun's Rest are enough to " +
        "keep me away from it.",
      choices: [
        {
          text: "What makes Winterfang Cavern so dangerous?",
          nextNodeId: "cavern-expedition",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "not-started",
            },
          ],
        },
        {
          text: "Will you guide another expedition there now?",
          nextNodeId: "cavern-expedition-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Safe footing, and a safe return.",
      choices: [],
    },

    "cavern-expedition": {
      text:
        "An expedition turned back there without speaking much about why. One guide told me the trolls " +
        "were bad enough; another kept looking over his shoulder when I asked about the ice. I cannot " +
        "take people along a route I don't understand.",
      choices: [
        {
          text: "What would make the route safer?",
          nextNodeId: "cavern-expedition-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "cavern-expedition-request": {
      text:
        "Deal with twenty ice trolls at Winterfang Cavern first. Only then investigate the frost " +
        "wraiths farther into the danger; I need fifteen dealt with before I can consider taking " +
        "another party that way. Don't let curiosity persuade you to go farther than your equipment " +
        "allows.",
      choices: [
        {
          text: "I'll see whether the cavern can be made safer.",
          nextNodeId: "cavern-expedition-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-white-silence" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "cavern-expedition-agreed": {
      text:
        "Take provisions. I've guided enough people who thought the journey home would be the easy " +
        "part. Turn back if you need to; there's no shame in coming back prepared.",
      choices: [],
    },

    "cavern-expedition-advice": {
      text:
        "Clear the ice trolls before taking on the frost wraiths. The cavern is no place to discover " +
        "that you brought too little food. Come back when you've dealt with both.",
      choices: [
        {
          text: "The trolls and wraiths have been dealt with.",
          nextNodeId: "cavern-expedition-settled",
          requirements: [{ kind: "quest-ready", questId: "the-white-silence" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "cavern-expedition-settled": {
      text:
        "That gives us some room to plan a sensible expedition. The stories about the wraiths trouble " +
        "me more than the trolls, though. Hilda in Stormvale knows the old northern tales; she might be" +
        " able to put what you saw in some sort of context.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-white-silence" }],
    },

    "cavern-expedition-afterwards": {
      text:
        "When I'm satisfied the party can make the return journey. A guide's reputation is worth " +
        "nothing if the people he leads do not make it home.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
