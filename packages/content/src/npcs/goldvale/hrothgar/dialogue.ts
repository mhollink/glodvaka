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
          text: "Vidar sent me to ask about the burial ceremony.",
          nextNodeId: "rites-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "forgotten-rites",
              objectiveId: "ceremony",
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
        "My family once tended offerings here. Now I watch for signs of unrest, and tell Vidar " +
        "what I see when he comes asking questions.",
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
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    rituals: {
      text:
        "Bread, a little drink, sometimes a keepsake. My grandmother said the dead ought to be " +
        "remembered as people, not feared as shadows. We never asked anything in return.",
      choices: [
        {
          text: "Vidar would like to know how the ceremony was performed.",
          nextNodeId: "rites-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "forgotten-rites",
              objectiveId: "ceremony",
            },
          ],
        },
        {
          text: "When did the dead become restless?",
          nextNodeId: "changes",
        },
        {
          text: "Have you noticed any markings?",
          nextNodeId: "marks",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    changes: {
      text:
        "There was no single night I can point to. First the offerings went undisturbed. Then " +
        "folk began returning from the barrow with stories of movement among the stones. " +
        "Eventually nobody wanted to bring the offerings at all.",
      choices: [
        {
          text: "Have you noticed any markings?",
          nextNodeId: "marks",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    marks: {
      text:
        "There are stones I remember from childhood, and others whose markings I cannot recall " +
        "seeing before. Vidar asks whether they are new or merely uncovered. I wish I had paid " +
        "more attention when my grandmother was still here.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "rites-discussion": {
      text:
        "We prepared the remains with yarrow and mugwort, laid them gently in the earth, and " +
        "spoke the names of the departed. The family gave thanks for the life lived. My " +
        "grandmother insisted we remember the words, but there was no secret to them.",
      choices: [
        {
          text: "Were these rites followed for the recent burials?",
          nextNodeId: "rites-witness",
        },
        {
          text: "Why those particular herbs?",
          nextNodeId: "rites-herbs",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "rites-herbs": {
      text:
        "Yarrow and mugwort were passed down to us by those who tended the stones before my " +
        "time. I cannot promise they held any special power. They were part of the custom, " +
        "nothing more that I know.",
      choices: [
        {
          text: "And were the customs followed?",
          nextNodeId: "rites-witness",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "rites-witness": {
      text:
        "I helped prepare the graves myself. Every step was carried out as I remember it. Even " +
        "so, repeat it if Vidar thinks it will help. Tell him to bring the same herbs, and lay " +
        "the recovered remains to rest once more.",
      choices: [
        {
          text: "I'll tell Vidar exactly what you remember.",
          nextNodeId: "rites-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "forgotten-rites",
              objectiveId: "ceremony",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "forgotten-rites",
              objectiveId: "ceremony",
            },
          ],
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "rites-heard": {
      text: "Thank you. I hope the dead find peace, even if the answer is not in the old words.",
      choices: [
        {
          text: "I'll return to Vidar.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    farewell: {
      text: "Walk gently among the stones.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
