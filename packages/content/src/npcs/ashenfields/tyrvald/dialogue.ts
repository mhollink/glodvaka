import type { DialogueDefinition } from "@glodvaka/domain";

export const tyrvaldDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is nothing here for a traveller who seeks an easy road.",
      choices: [
        { text: "Why do you remain here?", nextNodeId: "conversation" },
        { text: "Do you ever tire of standing watch?", nextNodeId: "solitude" },
        {
          text: "Has anything moved closer to your watch?",
          nextNodeId: "ashland-perimeter-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "active",
            },
          ],
        },
        {
          text: "I've dealt with the hounds and the elementals.",
          nextNodeId: "ashland-perimeter-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-sentinels-watch" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Freydis and I once travelled together. We learned that some discoveries are better watched " +
        "than pursued, and I have not forgotten that lesson.",
      choices: [
        {
          text: "What did you and Freydis discover?",
          nextNodeId: "expedition",
        },
        { text: "What are you watching for?", nextNodeId: "watch" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    solitude: {
      text:
        "Often. Silence becomes less agreeable once you have had enough of it. I still prefer it to " +
        "crowds asking when I intend to return. Some days I think Freydis would have been right to " +
        "insist I go home.",
      choices: [
        {
          text: "What did you and Freydis discover?",
          nextNodeId: "expedition",
        },
        { text: "What are you watching for?", nextNodeId: "watch" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    expedition: {
      text:
        "An old place that did not fit the accounts we had been given. We disagreed about what it meant" +
        " and whether to pursue the matter. I learned that wanting an answer is not the same as being " +
        "ready for one.",
      choices: [
        { text: "What are you watching for?", nextNodeId: "watch" },
        {
          text: "Freydis told me about Hrimnir. She thought you should hear of it.",
          nextNodeId: "ashland-perimeter",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "completed",
            },
          ],
        },
        {
          text: "Do you think you will ever leave your watch?",
          nextNodeId: "ashland-perimeter-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    watch: {
      text:
        "Changes, mostly. Things people insist are permanent sometimes prove otherwise. I have no grand" +
        " revelation to offer a traveller, only the advice to take the dangers farther into the wastes " +
        "seriously.",
      choices: [
        {
          text: "Has anything changed in the wastes recently?",
          nextNodeId: "ashland-perimeter",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep moving, and do not stray without reason.",
      choices: [],
    },

    "ashland-perimeter": {
      text:
        "So she still remembers our expeditions. I sometimes hear her voice when I find myself " +
        "considering a foolish journey. The ash hounds have been coming nearer my watch, and I have " +
        "seen the elementals stirring farther out. I have spent enough time looking at the changes " +
        "without being able to do much about them.",
      choices: [
        {
          text: "Could I help you keep watch over the wastes?",
          nextNodeId: "ashland-perimeter-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "ashland-perimeter-request": {
      text:
        "Deal with thirty ash hounds in the Cinder Wastes first. Then confront twenty cinder " +
        "elementals. I ask you to observe as well as fight. There is no virtue in walking farther into " +
        "danger simply because somebody has given you a reason to begin.",
      choices: [
        {
          text: "I'll help clear the perimeter first.",
          nextNodeId: "ashland-perimeter-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-sentinels-watch" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "ashland-perimeter-agreed": {
      text:
        "Good. Freydis was right about one thing: a person who returns can tell you what they saw. " +
        "Don't let what you hope to discover become more important than returning.",
      choices: [],
    },

    "ashland-perimeter-advice": {
      text:
        "The hounds first. Once they are thinned, there are the cinder elementals to investigate. Stay " +
        "with the Cinder Wastes for now; we have enough to learn there without pursuing every strange " +
        "movement in the ash.",
      choices: [
        {
          text: "I've dealt with the hounds and the elementals.",
          nextNodeId: "ashland-perimeter-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-sentinels-watch" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "ashland-perimeter-settled": {
      text:
        "Thank you. It has been a long time since someone else brought me an account of this place. I " +
        "will keep watching. If you speak to Gerd, tell him some of the old ruins may be worth looking " +
        "at again, though I would rather he sent someone prepared than followed the first story he " +
        "heard.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-sentinels-watch" }],
    },

    "ashland-perimeter-afterwards": {
      text:
        "Perhaps. I used to believe that an answer would tell me when I could go home. I have started " +
        "to think I may have to make that decision without one.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
