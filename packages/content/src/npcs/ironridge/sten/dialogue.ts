import type { DialogueDefinition } from "@glodvaka/domain";

export const stenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is more to mining than swinging a pickaxe.",
      choices: [
        { text: "What makes a good miner?", nextNodeId: "conversation" },
        { text: "How should a new miner train?", nextNodeId: "mining" },
        {
          text: "Where should I take my iron ore?",
          nextNodeId: "ore-to-ingot-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "active",
            },
          ],
        },
        {
          text: "I've mined the iron and worked it into ingots.",
          nextNodeId: "ore-to-ingot-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-weight-of-iron" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Knowing which rock is worth the effort. Arne in Frosthollow and I have argued about ore seams " +
        "for longer than I care to admit.",
      choices: [
        { text: "What do you and Arne disagree on?", nextNodeId: "arne" },
        { text: "Why is coal so important here?", nextNodeId: "coal" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    mining: {
      text:
        "Start with rock you can work comfortably. A better pickaxe can make the job quicker, but it " +
        "does not replace experience. Spend time learning before chasing the most valuable ore you have" +
        " heard about.",
      choices: [
        { text: "What do you and Arne disagree on?", nextNodeId: "arne" },
        { text: "Why is coal so important here?", nextNodeId: "coal" },
        {
          text: "What should I learn once I can mine iron?",
          nextNodeId: "ore-to-ingot",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "mining", level: 15 },
          ],
        },
        {
          text: "Mining feels a little different after working at the forge.",
          nextNodeId: "ore-to-ingot-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    arne: {
      text:
        "He swears a good prospector follows the character of the stone. I say he follows whatever " +
        "stone happens to contain silver. We have each sent the other specimens that proved absolutely " +
        "nothing.",
      choices: [
        { text: "Why is coal so important here?", nextNodeId: "coal" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    coal: {
      text:
        "A mine is only the beginning of a long chain of work. The smiths need fuel and the miners need" +
        " tools. If you want to understand Ironridge, follow what leaves Blackstone Colliery and see " +
        "how many people depend on it.",
      choices: [
        {
          text: "I'd like to understand where the ore goes after the mine.",
          nextNodeId: "ore-to-ingot",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "mining", level: 15 },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "May your next strike find good stone.",
      choices: [],
    },

    "ore-to-ingot": {
      text:
        "A miner can spend a lifetime breaking rock and never see what happens to it. I prefer an " +
        "apprentice who knows why a smith sends one load back and praises another. It makes both jobs " +
        "easier.",
      choices: [
        {
          text: "Would you show me how to judge the result?",
          nextNodeId: "ore-to-ingot-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "ore-to-ingot-request": {
      text:
        "Mine thirty iron ore and then smelt twenty iron ingots at a forge. Smithing level fifteen will" +
        " get you started. Keep the spare ore; what I want is for you to see the work through from the " +
        "rock to the ingot, not give me a shipment.",
      choices: [
        {
          text: "I'll follow the ore all the way to the forge.",
          nextNodeId: "ore-to-ingot-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "mining", level: 15 },
          ],
          effects: [{ kind: "start-quest", questId: "the-weight-of-iron" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "ore-to-ingot-agreed": {
      text:
        "Good. Pay attention to which work asks patience and which asks strength. You'll find a reason " +
        "to take more care with your next load.",
      choices: [],
    },

    "ore-to-ingot-advice": {
      text:
        "Once you've mined your thirty pieces, a forge such as the one in Sindergard will do. Smelt " +
        "twenty iron ingots. The work is yours, and so is the metal.",
      choices: [
        {
          text: "I've mined the iron and worked it into ingots.",
          nextNodeId: "ore-to-ingot-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-weight-of-iron" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "ore-to-ingot-settled": {
      text:
        "And now you know a little more about the people who use what we dig out. Gunnar at Sindergard " +
        "will appreciate a smith who remembers what an ingot costs a miner in effort. Keep your work; " +
        "it ought to lead to more work.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-weight-of-iron" }],
    },

    "ore-to-ingot-afterwards": {
      text:
        "That's the lesson. The best miner and the best smith are not necessarily the same person, but " +
        "both do better when they understand each other's work.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
