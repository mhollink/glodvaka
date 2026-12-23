import type { DialogueDefinition } from "@glodvaka/domain";

export const eirikrDialogue = {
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
        {
          text: "Edda sent me to find a hatchet.",
          nextNodeId: "tool-requirements",
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "getting-ready",
            },
          ],
        },
        {
          text: "Remind me how to make the tools.",
          nextNodeId: "tool-instructions",
          requirements: [
            {
              kind: "quest-status",
              questId: "tools-of-the-trade",
              status: "active",
            },
          ],
        },
        {
          text: "I have forged both tools.",
          nextNodeId: "tools-completed",
          requirements: [
            { kind: "quest-ready", questId: "tools-of-the-trade" },
          ],
          effects: [{ kind: "complete-quest", questId: "tools-of-the-trade" }],
        },
        {
          text: "Any advice for my new tools?",
          nextNodeId: "after-tools",
          requirements: [
            {
              kind: "quest-status",
              questId: "tools-of-the-trade",
              status: "completed",
            },
          ],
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
        "Sigrid prepares the timber, and Torsten in Riverbend works the metal. " +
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
        "A good tool begins with sound timber and properly worked metal. " +
        "If you want to understand both, try making your own axe and pickaxe.",
      choices: [
        {
          text: "Show me how.",
          nextNodeId: "tool-instructions",
          effects: [{ kind: "start-quest", questId: "tools-of-the-trade" }],
        },
        {
          text: "Remind me what I need.",
          nextNodeId: "tool-instructions",
          requirements: [
            {
              kind: "quest-status",
              questId: "tools-of-the-trade",
              status: "active",
            },
          ],
        },
        {
          text: "What are you working on?",
          nextNodeId: "workshop",
        },
      ],
    },

    "tool-requirements": {
      text: "Did she now? Let me have a look. Most of my tools are spoken for, but I believe I have an old hatchet somewhere.",
      choices: [
        {
          text: "Anything will do.",
          nextNodeId: "first-tool",
        },
      ],
    },

    "first-tool": {
      text: "Here we are. It's seen better days, but the handle is sound and the blade still has an edge. Take it. Every craft begins with a humble tool, after all.",
      choices: [],
      onEnter: [
        { kind: "give-item", itemId: "worn-hatchet", quantity: 1 },
        {
          kind: "complete-objective",
          questId: "fuel-for-the-fire",
          objectiveId: "first-tools",
        },
      ],
    },

    "tool-instructions": {
      text:
        "Start with two birch handles. Cut birch in the nearby woods and use our sawmill and workshop here in Oakridge. " +
        "Next, make four brass ingots at Torsten's forge in Riverbend. " +
        "Finally forge a hatchet and a pickaxe. Come back when you're done; both tools are yours.",
      choices: [{ text: "I'll get to work.", nextNodeId: "farewell" }],
    },

    "tools-completed": {
      text:
        "Well done. You now know why a sound tool takes more than one craft. " +
        "Keep them in good condition, and they will repay the effort on every swing.",
      choices: [{ text: "Thank you for teaching me.", nextNodeId: "farewell" }],
    },

    "after-tools": {
      text: "Use the right tool for the job. A little care at the workbench saves a great deal of effort in the woods and mines.",
      choices: [{ text: "I'll remember that.", nextNodeId: "farewell" }],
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
