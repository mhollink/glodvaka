import type { DialogueDefinition } from "@glodvaka/domain";

export const ketilDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A broken pillar can tell you more than a whole book, if you study it long enough.",
      choices: [
        { text: "Who built these ruins?", nextNodeId: "conversation" },
        {
          text: "Rurik asked me what you found in your survey.",
          nextNodeId: "marks-on-entrances-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "stones-that-speak",
              objectiveId: "survey",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "I have no certainty. Rurik and I compare the stonework with other sites, but the old builders " +
        "left us few easy answers.",
      choices: [
        {
          text: "Rurik asked me what you found in your survey.",
          nextNodeId: "marks-on-entrances-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "stones-that-speak",
              objectiveId: "survey",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Watch your step around the fallen stone.",
      choices: [],
    },

    "marks-on-entrances-discussion": {
      text:
        "He would ask about the little strokes before he asked whether the roof was still standing. " +
        "I've made note of them in a number of places. What interests me isn't how often they appear, " +
        "but where they don't.",
      choices: [
        {
          text: "Where do the marks appear, then?",
          nextNodeId: "marks-on-entrances-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "stones-that-speak",
              objectiveId: "survey",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "stones-that-speak",
              objectiveId: "survey",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "marks-on-entrances-heard": {
      text:
        "Around the entrances, never on the fallen pillars. It is as if the builders wanted something " +
        "to stay on one side. I cannot tell you what. Rurik will want to compare this with the barrow " +
        "shard; clearing some of the golems would also let me get back to the rest of the survey.",
      choices: [
        {
          text: "I'll pass that on to Rurik and deal with the golems.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
