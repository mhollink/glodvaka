import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { toolsOfTheTrade } from "../../../quests/tutorials/003-tools-of-the-trade";

export const eirikrDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ah, a customer with all their fingers. Excellent. Let us try to keep it that way.",
      choices: [
        {
          text: "I've helped restock the hearth. Can you teach me to make my own tools?",
          nextNodeId: "learning",
          requirements: questStartRequirements(toolsOfTheTrade),
        },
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
          requirements: questStartRequirements(toolsOfTheTrade),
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
          requirements: questStartRequirements(toolsOfTheTrade),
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
          nextNodeId: "accept-tools",
          requirements: questStartRequirements(toolsOfTheTrade),
        },
        {
          text: "I'm not keen on depending on borrowed tools.",
          nextNodeId: "independent-tools",
          requirements: questStartRequirements(toolsOfTheTrade),
        },
        {
          text: "How am I supposed to get metal without a pickaxe?",
          nextNodeId: "pickaxe-question",
          requirements: questStartRequirements(toolsOfTheTrade),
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
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "getting-ready",
            },
          ],
        },
        {
          text: "An old hatchet? Is it safe to use?",
          nextNodeId: "old-hatchet",
        },
        { text: "I will come back for it.", nextNodeId: "farewell" },
      ],
    },

    "old-hatchet": {
      text: "I said old, not broken. I've checked the wedge myself. It won't win any prizes, but it will bring a birch down.",
      choices: [
        {
          text: "Fair enough. Thank you.",
          nextNodeId: "first-tool",
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "getting-ready",
            },
          ],
        },
        { text: "Perhaps later.", nextNodeId: "farewell" },
      ],
    },

    "first-tool": {
      text: "Here we are. It's seen better days, but the handle is sound and the blade still has an edge. Take it. Every craft begins with a humble tool, after all. Equip it at a bank before you go cutting.",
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
        "Then mine copper and zinc at the Copper Mine and make at least four brass ingots at Torsten's forge in Riverbend. " +
        "Each ingot takes two copper ore and one zinc ore. You need Smithing level three to forge the tools, so make extra ingots if you need the practice. " +
        "Finally, make a brass hatchet and pickaxe and return to me. Both tools are yours to keep.",
      choices: [{ text: "I'll get to work.", nextNodeId: "farewell" }],
    },

    "tools-completed": {
      text:
        "Well done. You now know why a sound tool takes more than one craft. " +
        "Keep them in good condition, and they will repay the effort on every swing.",
      choices: [
        { text: "Thank you for teaching me.", nextNodeId: "next-armour" },
        {
          text: "I reckon I'm ready to make something bigger.",
          nextNodeId: "next-armour",
        },
        { text: "I'll take good care of them.", nextNodeId: "farewell" },
      ],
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

    "independent-tools": {
      text: "Good. Borrowed tools tend to break precisely when their owner comes looking for them. Learn to make your own and you'll never have to rely on mine.",
      choices: [
        {
          text: "Let's get started.",
          nextNodeId: "accept-tools",
          requirements: questStartRequirements(toolsOfTheTrade),
        },
        { text: "I'll think on it.", nextNodeId: "farewell" },
      ],
    },

    "pickaxe-question": {
      text: "By asking someone who keeps spare tools. I've an old pickaxe that won't impress a miner, but it will get copper and zinc out of the ground.",
      choices: [
        {
          text: "That sounds like a good start.",
          nextNodeId: "accept-tools",
          requirements: questStartRequirements(toolsOfTheTrade),
        },
        { text: "I'll come back later.", nextNodeId: "farewell" },
      ],
    },

    "accept-tools": {
      text:
        "Here, take this worn pickaxe. The point has seen better days, but it will do for copper and zinc. " +
        "Equip it at a bank before mining, just as you did with your hatchet. Now, let me explain what we're making.",
      onEnter: [
        { kind: "start-quest", questId: toolsOfTheTrade.id },
        { kind: "give-item", itemId: "worn-pickaxe", quantity: 1 },
      ],
      choices: [{ text: "I'm listening.", nextNodeId: "tool-instructions" }],
    },

    "next-armour": {
      text: "Torsten can show you how to make weapons and armour next. Find him in Riverbend when you're ready. Smithing four and Woodworking five should see you through.",
      choices: [{ text: "I'll speak with Torsten.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "A good tool is an investment. A bad one is a lesson.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
