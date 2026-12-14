import type { DialogueDefinition } from "@glodvaka/domain";

export const hrothgarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I stay out here. The dead have enough company beneath those stones.",
      choices: [
        {
          text: "Why do you watch the barrow?",
          nextNodeId: "conversation",
        },
        {
          text: "What were the offerings for?",
          nextNodeId: "rituals",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "My family once tended offerings here. Now I watch for signs of unrest, and tell Vidar what I see when he comes asking questions.",
      choices: [
        {
          text: "When did the dead become restless?",
          nextNodeId: "changes",
        },
        {
          text: "Have you noticed any markings?",
          nextNodeId: "marks",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    rituals: {
      text: "Bread, a little drink, sometimes a keepsake. My grandmother said the dead ought to be remembered as people, not feared as shadows. We never asked anything in return.",
      choices: [
        {
          text: "When did the dead become restless?",
          nextNodeId: "changes",
        },
        {
          text: "Have you noticed any markings?",
          nextNodeId: "marks",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    changes: {
      text: "There was no single night I can point to. First the offerings went undisturbed. Then folk began returning from the barrow with stories of movement among the stones. Eventually nobody wanted to bring the offerings at all.",
      choices: [
        {
          text: "Have you noticed any markings?",
          nextNodeId: "marks",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    marks: {
      text: "There are stones I remember from childhood, and others whose markings I cannot recall seeing before. Vidar asks whether they are new or merely uncovered. I wish I had paid more attention when my grandmother was still here.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Walk gently among the stones.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
