import type { DialogueDefinition } from "@glodvaka/domain";

export const hildaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Sit a while if you wish. The wind has told me all its stories already.",
      choices: [
        {
          text: "What stories do you remember?",
          nextNodeId: "conversation",
        },
        {
          text: "Who taught you these stories?",
          nextNodeId: "storytelling",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "There are songs about a king who ruled from a throne of ice. Nobody agrees whether he was a man, a jotunn or merely a warning.",
      choices: [
        {
          text: "What happened to the king?",
          nextNodeId: "king",
        },
        {
          text: "Do you believe the stories about jotnar?",
          nextNodeId: "jotunn",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    storytelling: {
      text: "My mother told them when we could not sleep through the wind. She changed the ending depending on whether we had been good that day. I learned early that a storyteller holds a great deal of power.",
      choices: [
        {
          text: "What happened to the king?",
          nextNodeId: "king",
        },
        {
          text: "Do you believe the stories about jotnar?",
          nextNodeId: "jotunn",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    king: {
      text: "In one song his people deserted him. In another he turned away every guest until winter itself was his only companion. I suspect they are different ways of warning against the same sort of ruler.",
      choices: [
        {
          text: "Do you believe the stories about jotnar?",
          nextNodeId: "jotunn",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    jotunn: {
      text: "Belief is not the same as certainty. There are things in Frosthollow that would make even a sensible person reach for a legend. Whether the old songs describe them accurately is another matter.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May the wind have kinder stories for you.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
