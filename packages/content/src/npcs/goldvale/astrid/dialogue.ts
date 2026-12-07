import type { DialogueDefinition } from "@glodvaka/domain";

export const astridDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Come, traveller. Rest a while by the fire. The world can wait.",
      choices: [
        {
          text: "Who are you?",
          nextNodeId: "about-astrid",
        },
        {
          text: "Tell me about Goldvale.",
          nextNodeId: "about-goldvale",
        },
        {
          text: "About the bread you needed...",
          nextNodeId: "bread-preparations",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-first-hearth",
              status: "active",
            },
          ],
        },
        {
          text: "I have brought the bread.",
          nextNodeId: "bread-completed",
          requirements: [{ kind: "quest-ready", questId: "the-first-hearth" }],
          effects: [{ kind: "complete-quest", questId: "the-first-hearth" }],
        },
        {
          text: "How is everyone at the hearth?",
          nextNodeId: "after-first-hearth",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-first-hearth",
              status: "completed",
            },
          ],
        },
      ],
    },

    "about-astrid": {
      text:
        "Astrid, though most here call me the Hearthkeeper. I have tended this fire since " +
        "I was a young woman. My mother tended it before me, and her mother before her.",
      choices: [
        {
          text: "Why is the hearth so important?",
          nextNodeId: "the-hearth",
        },
      ],
    },

    "the-hearth": {
      text:
        "A hearth is more than a place to warm your hands. It is where we share our meals, " +
        "remember our ancestors and welcome those who have wandered far from home.",
      choices: [
        {
          text: "Is there anything I can do to help?",
          nextNodeId: "food-shortage",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-first-hearth",
              status: "not-started",
            },
          ],
        },
        {
          text: "Tell me about Goldvale.",
          nextNodeId: "about-goldvale",
        },
      ],
    },

    "food-shortage": {
      text:
        "The harvest has been kind to us, but there are more mouths to feed than usual. " +
        "Travellers, farmers and Ragnar's watchmen all depend on the hearth. " +
        "I could use another pair of hands preparing some bread for them.",
      choices: [
        {
          text: "Perhaps I could help.",
          nextNodeId: "bread-preparations",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-first-hearth",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-first-hearth" }],
        },
        {
          text: "Perhaps another time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "bread-preparations": {
      text:
        "Gather sixty wheat at Sunfield Farm, mill fifteen bags of flour in Sunmead, and bake thirty loaves here. " +
        "Bring me eight for the hearth. The rest are yours to keep for your travels.",
      choices: [],
    },

    "bread-completed": {
      text:
        "Ah, the smell of freshly baked bread. You've done a kindness for many people today. " +
        "Take these coins, and keep the remaining bread for the road.",
      choices: [{ text: "I was glad to help.", nextNodeId: "farewell" }],
    },

    "after-first-hearth": {
      text: "The hearth has been busy, and nobody has gone hungry. Small kindnesses travel further than we expect.",
      choices: [{ text: "I'm glad to hear it.", nextNodeId: "farewell" }],
    },

    "about-goldvale": {
      text:
        "These lands were once nothing more than scattered farms and woodland trails. " +
        "We built our settlements around the hearths of those who chose to remain. " +
        "But not everything beneath Goldvale belongs to our people.",
      choices: [
        {
          text: "What do you mean?",
          nextNodeId: "old-barrow",
        },
      ],
    },

    "old-barrow": {
      text:
        "Have you heard of the Old Barrow? It was ancient even when my grandmother was a child. " +
        "We once left offerings there to honour the dead. " +
        "Now the dead no longer seem content to remain beneath the earth.",
      choices: [
        {
          text: "Why have the dead risen?",
          nextNodeId: "draugar",
        },
      ],
    },

    draugar: {
      text:
        "The old stories speak of draugar, bound to this world by something stronger than death. " +
        "Vidar believes the markings found within the barrow may explain their unrest. " +
        "I fear such knowledge is beyond me.",
      choices: [
        {
          text: "What sort of markings?",
          nextNodeId: "runes",
        },
        {
          text: "Who is Vidar?",
          nextNodeId: "vidar",
        },
      ],
    },

    runes: {
      text:
        "Runes, or so he calls them. Travellers sometimes return with fragments bearing strange markings. " +
        "Vidar has spent years trying to understand them.",
      choices: [
        {
          text: "Where can I find Vidar?",
          nextNodeId: "vidar",
        },
      ],
    },

    vidar: {
      text:
        "You will find him in Oakridge. He is an unusual man, always collecting old stones and " +
        "listening to stories others would rather forget. Tell him Astrid sent you.",
      onEnter: [
        {
          kind: "set-flag",
          flagId: "astrid-referred-vidar",
        },
      ],
      choices: [
        {
          text: "Thank you. I will seek him out.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May the embers light your way, traveller.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
