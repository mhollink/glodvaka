import type { DialogueDefinition } from "@glodvaka/domain";

export const runaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The tide brings back things people thought were lost.",
      choices: [
        {
          text: "What do sailors tell you?",
          nextNodeId: "conversation",
        },
        {
          text: "Do sailors have their own traditions?",
          nextNodeId: "customs",
        },
        {
          text: "Vidar sent me to ask about the figures in the water.",
          nextNodeId: "sea-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "runa",
            },
          ],
        },
        {
          text: "About the lost shipments...",
          nextNodeId: "sea-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "active",
            },
          ],
        },
        {
          text: "Magnus wondered which sailors' stories about the far coast agreed.",
          nextNodeId: "tower-without-light-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },
    conversation: {
      text:
        "Some speak of worked stone beneath unfamiliar waters. I cannot tell whether they have " +
        "discovered something ancient or simply seen rocks through tired eyes.",
      choices: [
        {
          text: "What do they mean by worked stone?",
          nextNodeId: "submerged",
        },
        {
          text: "Have you heard of the Drowned Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    customs: {
      text:
        "Some leave a small token at Havngard before departure. Others touch the same stone " +
        "whenever they return. I do not insist that everyone share the same beliefs; I am " +
        "simply pleased when they come home.",
      choices: [
        {
          text: "Have you heard of the Drowned Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    submerged: {
      text:
        "They describe regular shapes and lines that seem too deliberate to be natural. Yet two " +
        "sailors describing the same place rarely agree on what they saw. I collect the " +
        "accounts rather than decide which one is true.",
      choices: [
        {
          text: "Have you heard of the Drowned Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "Magnus wondered which sailors' stories about the far coast agreed.",
          nextNodeId: "tower-without-light-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    barrow: {
      text:
        "People speak of it in quieter voices than they use for ordinary wrecks. There are " +
        "stories of graves near the water, but whether they belong to the same history as the " +
        "distant stones is something I cannot say.",
      choices: [
        {
          text: "Vidar heard of figures emerging from the waters.",
          nextNodeId: "sea-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "runa",
            },
          ],
        },
        {
          text: "What do we know of the lost cargo?",
          nextNodeId: "sea-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "active",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "sea-discussion": {
      text:
        "Fishing boats returning here have been forced to abandon their routes. People say that " +
        "figures rose from the shallows near the Drowned Barrow. Several boats were badly " +
        "damaged, and the last shipment of fish never made it home.",
      choices: [
        {
          text: "Are there witnesses?",
          nextNodeId: "sea-witness",
        },
        {
          text: "Can I help the harbour?",
          nextNodeId: "sea-witness",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "sea-witness": {
      text:
        "Sigrun survived one of the attacks. She's sheltering near the Drowned Barrow with a " +
        "handful of others, watching for boats to return. First bring one hundred and fifty raw " +
        "herring and a hundred oak planks here. We must replace the missing catch and mend the " +
        "damaged boats.",
      choices: [
        {
          text: "I'll help replace the shipments and repair the boats.",
          nextNodeId: "sea-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "runa",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "what-the-sea-keeps",
              objectiveId: "runa",
            },
          ],
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "sea-heard": {
      text:
        "You have my thanks. Bring the herring and oak planks here to Havngard. I'll divide " +
        "them among the crews and arrange the repairs.",
      choices: [
        {
          text: "About those supplies...",
          nextNodeId: "sea-progress",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "sea-progress": {
      text:
        "The crews need the catch restored and sound timber to repair their boats. Once those " +
        "needs are met, Sigrun can tell you what happened on the shore.",
      choices: [
        {
          text: "I've brought the herring and oak planks.",
          nextNodeId: "sea-supplied",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "what-the-sea-keeps",
              objectiveId: "shipments",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "what-the-sea-keeps",
              objectiveId: "shipments",
            },
          ],
        },
        {
          text: "Where can I find Sigrun?",
          nextNodeId: "sea-supplied",
          requirements: [
            {
              kind: "quest-stage",
              questId: "what-the-sea-keeps",
              stageId: "survivors",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "sea-supplied": {
      text:
        "We have what we need to start the repairs. Find Sigrun on the safe edge of the Drowned " +
        "Barrow. She saw things that none of the other sailors can quite make sense of. Please " +
        "listen to her before you draw any conclusions.",
      choices: [
        {
          text: "I'll find her at the barrow.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    farewell: {
      text: "May the tide bring you home.",
      choices: [],
    },
    "tower-without-light-discussion": {
      text:
        "Very few of them, when it comes to the shapes of the stones. One sailor drew a circle on my " +
        "table with his finger; another insisted there was a straight wall. Yet there is something that" +
        " appears in more than one account that I cannot explain away quite so easily.",
      choices: [
        {
          text: "What did they both remember?",
          nextNodeId: "tower-without-light-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "tower-without-light-heard": {
      text:
        "An unlit tower. Neither could say whether it stood on an island or a headland, and neither " +
        "agreed on the shape of the stones nearby. That is all I can tell you without adding details of" +
        " my own. If Solveig records it, let her record the uncertainty as well.",
      choices: [
        {
          text: "I'll make sure her account includes that.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
