import type { DialogueDefinition } from "@glodvaka/domain";

export const gormDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "If you have time to stand around, you have time to appreciate a good harvest.",
      choices: [
        { text: "Where does your wheat go?", nextNodeId: "conversation" },
        {
          text: "Ragnar asked me about the damage to your field.",
          nextNodeId: "torn-field-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "trouble-in-the-pasture",
              objectiveId: "report",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "To Bodil's mill in Sunmead. Astrid has fed more hungry travellers with our grain than I could " +
        "ever count.",
      choices: [
        {
          text: "Ragnar asked me about the damage to your field.",
          nextNodeId: "torn-field-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "trouble-in-the-pasture",
              objectiveId: "report",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Mind the crops on your way out.",
      choices: [],
    },

    "torn-field-discussion": {
      text:
        "Did he? Good. Come and look at the edge here. The fence is down, roots torn out of the earth, " +
        "and one of my troughs turned over. Whatever it was didn't come up the road like a traveller.",
      choices: [
        {
          text: "Did you see tracks leading anywhere?",
          nextNodeId: "torn-field-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "trouble-in-the-pasture",
              objectiveId: "report",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "trouble-in-the-pasture",
              objectiveId: "report",
            },
          ],
        },
        {
          text: "Looks like something had quite an appetite. What was it?",
          nextNodeId: "torn-field-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "trouble-in-the-pasture",
              objectiveId: "report",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "trouble-in-the-pasture",
              objectiveId: "report",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "torn-field-heard": {
      text:
        "Boar tracks, heading towards Oakridge Woods. They've been pushing nearer the farm every week. " +
        "Tell Ragnar it was the boars, not the outlaws. I could use a few quiet days to get that fence " +
        "back up.",
      choices: [
        {
          text: "I'll deal with the boars and let Ragnar know.",
          nextNodeId: "farewell",
        },
        {
          text: "Twelve boars should buy you some peace.",
          nextNodeId: "farewell",
        },
        { text: "I'll prepare before I go.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
