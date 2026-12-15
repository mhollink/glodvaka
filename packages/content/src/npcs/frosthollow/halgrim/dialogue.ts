import type { DialogueDefinition } from "@glodvaka/domain";

export const halgrimDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A forge is a welcome sight when the rest of the world is frozen.",
      choices: [
        { text: "What do you forge?", nextNodeId: "conversation" },
        { text: "Is there much work in Vintergard?", nextNodeId: "forge-work" },
        {
          text: "What did you say about working frostsilver?",
          nextNodeId: "winter-metal-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "metal-that-remembers-winter",
              status: "active",
            },
          ],
        },
        {
          text: "I've smelted the ten frostsilver ingots.",
          nextNodeId: "winter-metal-settled",
          requirements: [
            { kind: "quest-ready", questId: "metal-that-remembers-winter" },
          ],
        },
        {
          text: "Arne asked me to bring you five pieces of silver ore.",
          nextNodeId: "silver-on-anvil-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "silver-under-snow",
              objectiveId: "sample",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Whatever will survive the cold. Metal and timber both have their limits, and I have learned to" +
        " respect them.",
      choices: [
        { text: "Where does the metal come from?", nextNodeId: "metals" },
        { text: "What is your advice to an apprentice?", nextNodeId: "craft" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    "forge-work": {
      text:
        "Always. A miner brings a damaged tool, a hunter needs a sound blade, and Ylva insists that her" +
        " cooking gear is more important than either. I find it difficult to argue with someone " +
        "responsible for my dinner.",
      choices: [
        { text: "Where does the metal come from?", nextNodeId: "metals" },
        { text: "What is your advice to an apprentice?", nextNodeId: "craft" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    metals: {
      text:
        "Winterdeep and Silverpeak have kept miners occupied for generations. Arne is worth speaking " +
        "with if you are interested in the silver. He sees promise in stones most people would step " +
        "over.",
      choices: [
        { text: "What is your advice to an apprentice?", nextNodeId: "craft" },
        {
          text: "I've worked with Arne's silver. What about the ore from Winterdeep?",
          nextNodeId: "winter-metal",
          requirements: [
            {
              kind: "quest-status",
              questId: "metal-that-remembers-winter",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 60 },
          ],
        },
        {
          text: "I have a better appreciation of northern metals now.",
          nextNodeId: "winter-metal-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "metal-that-remembers-winter",
              status: "completed",
            },
          ],
        },
        {
          text: "Arne asked me to bring you five pieces of silver ore.",
          nextNodeId: "silver-on-anvil-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "silver-under-snow",
              objectiveId: "sample",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    craft: {
      text:
        "Learn the ordinary work before attempting the impressive work. A well-made tool that sees " +
        "daily use is worth more to its owner than an ornate blade left hanging on a wall.",
      choices: [
        {
          text: "I think I'm ready to work a more difficult metal.",
          nextNodeId: "winter-metal",
          requirements: [
            {
              kind: "quest-status",
              questId: "metal-that-remembers-winter",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 60 },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep your tools in good order.",
      choices: [],
    },

    "winter-metal": {
      text:
        "Frostsilver is a different sort of challenge. People admire the colour of the finished metal " +
        "and forget the work that came before it. I've seen a smith blame the cold for a mistake made " +
        "with the hammer. It is much easier to blame the weather than one's own hands.",
      choices: [
        {
          text: "How would you judge whether I am ready?",
          nextNodeId: "winter-metal-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "winter-metal-request": {
      text:
        "Smelt ten frostsilver ingots yourself. You'll need one piece of frostsilver ore and three coal" +
        " for each ingot, and Smithing level sixty. Use a forge; Winterdeep is one source of ore. I " +
        "want to see that you can work the metal, not that you can afford to buy it already smelted.",
      choices: [
        {
          text: "I'll work the ingots myself.",
          nextNodeId: "winter-metal-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "metal-that-remembers-winter",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 60 },
          ],
          effects: [
            { kind: "start-quest", questId: "metal-that-remembers-winter" },
          ],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "winter-metal-agreed": {
      text:
        "Good. Pay attention to what the metal does, rather than what you want it to do. You may find " +
        "that it teaches you something about ordinary smithing as well.",
      choices: [],
    },

    "winter-metal-advice": {
      text:
        "Ten ingots, three coal apiece. The ore from Winterdeep will serve you well, or you can source " +
        "it elsewhere. What matters is that you do the smelting yourself.",
      choices: [
        {
          text: "I've smelted the ten frostsilver ingots.",
          nextNodeId: "winter-metal-settled",
          requirements: [
            { kind: "quest-ready", questId: "metal-that-remembers-winter" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "winter-metal-settled": {
      text:
        "You have done the difficult part honestly. There is no secret in the hammer alone; learning to" +
        " read the metal is the real work. Keep those ingots and put them to something worthwhile.",
      choices: [],
      onEnter: [
        { kind: "complete-quest", questId: "metal-that-remembers-winter" },
      ],
    },

    "winter-metal-afterwards": {
      text:
        "Then the lesson was worth the fuel. You may find even stranger metal farther south. Don't let " +
        "a new name persuade you to forget what you've learned here.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "silver-on-anvil-discussion": {
      text:
        "Arne again. He has never sent me an ordinary stone without an extraordinary question attached " +
        "to it. Let me look at the sample. May I keep the five pieces to compare with the ore I know?",
      choices: [
        {
          text: "Yes. He wondered whether the bands affect the metal.",
          nextNodeId: "silver-on-anvil-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "silver-under-snow",
              objectiveId: "sample",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "silver-under-snow",
              objectiveId: "sample",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "silver-on-anvil-heard": {
      text:
        "Fine grain, certainly, but nothing in it proves a forgotten craft. Tell Arne I would like to " +
        "compare this with the Ironridge seams someday. He'll complain that I've given him another " +
        "question instead of an answer, and send Sten another letter.",
      choices: [
        { text: "I'll take him your opinion.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
