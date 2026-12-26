import type { DialogueDefinition } from "@glodvaka/domain";
import { unnaturalHungerDialogueNodes } from "./an-unnatural-hunger";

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
          text: "I'd like to discuss the unusual behaviour of the wolves.",
          nextNodeId: "hunger-business",
          requirements: [
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "active",
            },
          ],
        },
        {
          text: "About the wolves of Frosthollow...",
          nextNodeId: "hunger-business",
          requirements: [
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "completed",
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
          text: "I'd like to discuss the unusual behaviour of the wolves.",
          nextNodeId: "hunger-business",
          requirements: [
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "active",
            },
          ],
        },
        {
          text: "About the wolves of Frosthollow...",
          nextNodeId: "hunger-business",
          requirements: [
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "completed",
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

    ...unnaturalHungerDialogueNodes,
  },
} satisfies DialogueDefinition;
