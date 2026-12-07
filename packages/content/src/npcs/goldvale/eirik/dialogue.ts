import type { DialogueDefinition } from "@glodvaka/domain";

export const eirikDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ah, a customer with all their fingers. Excellent. Let us try to keep it that way.",
      choices: [
        {
          text: "What are you working on?",
          nextNodeId: "workshop",
        },
        {
          text: "How did you learn your craft?",
          nextNodeId: "history",
        },
      ],
    },

    workshop: {
      text:
        "A few handles and fittings. Everyone wants a better tool, but few want to understand " +
        "why their old one works poorly. A good fit saves effort on every swing.",
      choices: [
        {
          text: "Why do better tools matter?",
          nextNodeId: "speed",
        },
        {
          text: "Where do your materials come from?",
          nextNodeId: "materials",
        },
      ],
    },

    speed: {
      text:
        "A well-made axe or pickaxe does not make the tree or rock softer. " +
        "It makes your effort count for more. Over a long day, those small savings add up.",
      choices: [
        {
          text: "Can you teach me to make tools?",
          nextNodeId: "learning",
        },
        {
          text: "Where do your materials come from?",
          nextNodeId: "materials",
        },
      ],
    },

    materials: {
      text:
        "Torsten in Riverbend works the metal, and Sigrid in Greenhollow prepares the timber. " +
        "If either sends me poor materials, we all hear about it.",
      choices: [
        {
          text: "Can you teach me to make tools?",
          nextNodeId: "learning",
        },
        {
          text: "I will visit them.",
          nextNodeId: "farewell",
        },
      ],
    },

    learning: {
      text:
        "Study the workshop recipes and learn which materials each tool requires. " +
        "Start with what you can obtain and work your way upward. " +
        "I have no grand commission for you yet, but a capable pair of hands is always welcome.",
      choices: [
        {
          text: "I would like to help someday.",
          nextNodeId: "farewell",
        },
        {
          text: "What are you working on?",
          nextNodeId: "workshop",
        },
      ],
    },

    history: {
      text:
        "My first hammer was so badly balanced that I struck my thumb more often than the nail. " +
        "Torsten taught me to respect metal; Sigrid taught me to respect wood. " +
        "The thumb taught me the rest.",
      choices: [
        {
          text: "What is Oakridge like?",
          nextNodeId: "oakridge",
        },
        {
          text: "Why do better tools matter?",
          nextNodeId: "speed",
        },
      ],
    },

    oakridge: {
      text:
        "Quiet, usually. We have work, timber and a scholar who keeps bringing in stones he " +
        "refuses to let me use as weights. Vidar is his name. " +
        "He spends more time asking questions than sleeping.",
      choices: [
        {
          text: "What sort of stones?",
          nextNodeId: "vidar",
        },
        {
          text: "I should return to work.",
          nextNodeId: "farewell",
        },
      ],
    },

    vidar: {
      text:
        "Pieces of old stone with markings. He says they may tell us something about the Old Barrow. " +
        "If you are curious, speak to him yourself. I have enough trouble with the marks on my workbench.",
      choices: [
        {
          text: "I will speak to Vidar.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "A good tool is an investment. A bad one is a lesson.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
