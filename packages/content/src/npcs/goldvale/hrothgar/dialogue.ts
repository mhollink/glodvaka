import type { DialogueDefinition } from "@glodvaka/domain";

export const hrothgarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I stay out here. The dead have enough company beneath those stones.",
      choices: [
        { text: "Why do you watch the barrow?", nextNodeId: "conversation" },
        { text: "What were the offerings for?", nextNodeId: "rituals" },
        {
          text: "Vidar sent me to ask about the old burial customs.",
          nextNodeId: "bread-at-the-stones-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-forgotten-barrow",
              objectiveId: "watcher",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "My family once tended offerings here. Now I watch for signs of unrest, and tell Vidar what I " +
        "see when he comes asking questions.",
      choices: [
        { text: "When did the dead become restless?", nextNodeId: "changes" },
        { text: "Have you noticed any markings?", nextNodeId: "marks" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    rituals: {
      text:
        "Bread, a little drink, sometimes a keepsake. My grandmother said the dead ought to be " +
        "remembered as people, not feared as shadows. We never asked anything in return.",
      choices: [
        { text: "When did the dead become restless?", nextNodeId: "changes" },
        { text: "Have you noticed any markings?", nextNodeId: "marks" },
        {
          text: "Vidar sent me to ask about the old burial customs.",
          nextNodeId: "bread-at-the-stones-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-forgotten-barrow",
              objectiveId: "watcher",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    changes: {
      text:
        "There was no single night I can point to. First the offerings went undisturbed. Then folk " +
        "began returning from the barrow with stories of movement among the stones. Eventually nobody " +
        "wanted to bring the offerings at all.",
      choices: [
        { text: "Have you noticed any markings?", nextNodeId: "marks" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    marks: {
      text:
        "There are stones I remember from childhood, and others whose markings I cannot recall seeing " +
        "before. Vidar asks whether they are new or merely uncovered. I wish I had paid more attention " +
        "when my grandmother was still here.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Walk gently among the stones.",
      choices: [],
    },

    "bread-at-the-stones-discussion": {
      text:
        "Vidar has more questions than the stones have answers. I can tell you what my grandmother " +
        "taught me, though. She used to bring bread and a keepsake when she came to remember the dead. " +
        "We never thought of the carvings as something we needed to understand before we could pay our " +
        "respects.",
      choices: [
        {
          text: "Were the markings there before people left offerings?",
          nextNodeId: "bread-at-the-stones-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-forgotten-barrow",
              objectiveId: "watcher",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "the-forgotten-barrow",
              objectiveId: "watcher",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "bread-at-the-stones-heard": {
      text:
        "They were old even when my grandmother came here. The carvings are older than our offerings, " +
        "and the dead have grown restless only more recently. Don't mistake every mark for a grave " +
        "name. Tell Vidar that I remember the custom, but cannot tell him what the builders intended.",
      choices: [
        { text: "I'll tell him what you remember.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
