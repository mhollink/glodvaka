import type { DialogueDefinition } from "@glodvaka/domain";

export const vigdisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ash is not always an ending. Sometimes it is what remains to be remembered.",
      choices: [
        {
          text: "What do your traditions teach?",
          nextNodeId: "conversation",
        },
        {
          text: "What does faith mean here?",
          nextNodeId: "faith",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "That destruction and renewal belong to the same world. Our stories speak of a great burning, but people disagree on what it meant.",
      choices: [
        {
          text: "What do the stories say about the great burning?",
          nextNodeId: "burning",
        },
        {
          text: "Do people elsewhere share your beliefs?",
          nextNodeId: "other-beliefs",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    faith: {
      text: "To remember what we owe the living and the dead. In Ashenfields that feels particularly important. The heat may make us impatient, but it does not excuse abandoning those who depend on us.",
      choices: [
        {
          text: "What do the stories say about the great burning?",
          nextNodeId: "burning",
        },
        {
          text: "Do people elsewhere share your beliefs?",
          nextNodeId: "other-beliefs",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    burning: {
      text: "Some call it punishment, others the end of an age. One version speaks of people who thought their own knowledge made them untouchable. I do not know which parts are history and which are lessons added by those who survived.",
      choices: [
        {
          text: "Do people elsewhere share your beliefs?",
          nextNodeId: "other-beliefs",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "other-beliefs": {
      text: "Idun in Yggard preserves many traditions that sound familiar to me. We do not always tell the same stories in the same way. That does not make one of us less worthy of listening to the other.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May the embers remind you of home.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
