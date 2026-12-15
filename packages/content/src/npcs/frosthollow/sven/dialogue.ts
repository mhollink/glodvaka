import type { DialogueDefinition } from "@glodvaka/domain";

export const svenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Keep your eyes on the snow. It tells you who passed before you.",
      choices: [
        { text: "What lives in these woods?", nextNodeId: "conversation" },
        {
          text: "Can you tell what passed through here?",
          nextNodeId: "tracks",
        },
        {
          text: "Freydis sent me to ask about the frost wolf tracks.",
          nextNodeId: "circling-trails-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-northern-warning",
              objectiveId: "tracks",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Frost wolves and snow bears, among other creatures. Bera appreciates good hides, but no pelt " +
        "is worth a foolish encounter.",
      choices: [
        { text: "What does Bera do with the hides?", nextNodeId: "hides" },
        {
          text: "Do you prefer traps or a direct hunt?",
          nextNodeId: "trapping",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    tracks: {
      text:
        "Sometimes. The wolves tend to follow familiar trails, whereas a bear leaves little doubt about" +
        " its passage. A storm can hide both. I never assume a quiet patch of woodland is an empty one.",
      choices: [
        { text: "What does Bera do with the hides?", nextNodeId: "hides" },
        {
          text: "Do you prefer traps or a direct hunt?",
          nextNodeId: "trapping",
        },
        {
          text: "Freydis sent me to ask about the frost wolf tracks.",
          nextNodeId: "circling-trails-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-northern-warning",
              objectiveId: "tracks",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    hides: {
      text:
        "She understands how much work goes into a good pelt. A hunter sees the animal; a tanner sees " +
        "all the choices that will turn its hide into something useful. We need each other more than " +
        "either of us likes to admit.",
      choices: [
        {
          text: "Do you prefer traps or a direct hunt?",
          nextNodeId: "trapping",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    trapping: {
      text:
        "A trap rewards patience and knowledge of the creature's habits. A direct hunt demands other " +
        "skills. I learned both from people who would be very disappointed if I mistook either for a " +
        "contest of strength.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Watch the snow on your way back.",
      choices: [],
    },

    "circling-trails-discussion": {
      text:
        "Look at the ground near the old trail. A wolf following a herd leaves a trail that makes " +
        "sense. Lately I have found tracks circling places where people walk, even when the herds have " +
        "gone elsewhere.",
      choices: [
        {
          text: "Have you seen them doing that more than once?",
          nextNodeId: "circling-trails-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-northern-warning",
              objectiveId: "tracks",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "a-northern-warning",
              objectiveId: "tracks",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "circling-trails-heard": {
      text:
        "More than once, and on days when no prey came through. That is what bothers me. Tell Freydis I" +
        " don't know why they're doing it; I only know where I've seen it. If you help thin the pack, " +
        "stay alert on the way back through Rimewood.",
      choices: [
        {
          text: "I'll let her know exactly what you've observed.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
