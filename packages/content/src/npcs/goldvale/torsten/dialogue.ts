import type { DialogueDefinition } from "@glodvaka/domain";

export const torstenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Mind the sparks. If you have come to admire the forge, do it from the other side of the anvil.",
      choices: [
        {
          text: "What do you forge here?",
          nextNodeId: "forge",
        },
        {
          text: "Why did you choose Riverbend?",
          nextNodeId: "riverbend",
        },
      ],
    },

    forge: {
      text:
        "Tools, blades and whatever else the village needs. A blade that bends " +
        "on the first strike is worth less than the ore it was made from.",
      choices: [
        {
          text: "Where do you get your ore?",
          nextNodeId: "ore",
        },
        {
          text: "What makes a good weapon?",
          nextNodeId: "weapon",
        },
      ],
    },

    ore: {
      text:
        "There is copper and zinc near Eldenvik and you can find iron in the quarry to the north. " +
        "Goldvale has enough to teach a young smith the basics. However, for the rarer metals, " +
        "you will eventually need to look farther afield.",
      choices: [
        {
          text: "What about Ironridge?",
          nextNodeId: "ironridge",
        },
        {
          text: "Can I learn smithing here?",
          nextNodeId: "learning",
        },
      ],
    },

    ironridge: {
      text:
        "The smiths of Ironridge boast that their mountains hold the finest metals in the world. " +
        "They may be right. I have seen impressive work from Stonehelm, though metal alone never made a master.",
      choices: [
        {
          text: "Can I learn smithing here?",
          nextNodeId: "learning",
        },
        {
          text: "I hope to visit someday.",
          nextNodeId: "farewell",
        },
      ],
    },

    learning: {
      text:
        "Start by gathering ore from the Copper Mine. You can use this forge of mine to work it into weapons and tools. " +
        "Learn what each metal asks of you. There is no shame in making simple things well before attempting anything grand.",
      choices: [
        {
          text: "Can you make gathering tools?",
          nextNodeId: "tools",
        },
        {
          text: "I will practise.",
          nextNodeId: "farewell",
        },
      ],
    },

    weapon: {
      text: "A weapon must suit the hand that wields it. Heavy steel is no comfort to someone who lacks the strength to use it.",
      choices: [
        {
          text: "What about some simple tools?",
          nextNodeId: "tools",
        },
        {
          text: "I should speak to Ragnar.",
          nextNodeId: "farewell",
        },
      ],
    },

    tools: {
      text:
        "Metal is only part of a good tool. For handles and fittings, speak to Eirik at the workshop in Oakridge. " +
        "He notices faults that even I miss, though you need not tell him I said that.",
      choices: [
        {
          text: "Where does he get his timber?",
          nextNodeId: "timber",
        },
        {
          text: "I will visit him.",
          nextNodeId: "farewell",
        },
      ],
    },

    timber: {
      text:
        "The woods near Oakridge, usually. Sigrid knows which wood is worth working and which belongs in the fire. " +
        "Between the sawmill and workshop in Oakridge, you will learn why a good tool takes more than one craft.",
      choices: [
        {
          text: "Thank you.",
          nextNodeId: "farewell",
        },
      ],
    },

    riverbend: {
      text:
        "The river brings water, and the roads bring work. The sound of the hammer has " +
        "been part of Riverbend for as long as I remember. I intend to keep it that way.",
      choices: [
        {
          text: "What do you forge here?",
          nextNodeId: "forge",
        },
        {
          text: "I will leave you to your work.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Work carefully. You cannot hammer a mistake back into ore.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
