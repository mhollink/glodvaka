import type { DialogueDefinition } from "@glodvaka/domain";

export const ivarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The southern fires have taught me more than any master could.",
      choices: [
        {
          text: "What makes these metals unusual?",
          nextNodeId: "conversation",
        },
        { text: "Why work in Muspelgard?", nextNodeId: "forge" },
        {
          text: "What did you want to compare with the old forge?",
          nextNodeId: "embersteel-work-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "active",
            },
          ],
        },
        {
          text: "I've worked the embersteel and forged the sword.",
          nextNodeId: "embersteel-work-settled",
          requirements: [{ kind: "quest-ready", questId: "fire-in-the-metal" }],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "They demand care and judgement, just as ordinary metals do, but they leave even less room for " +
        "mistakes. Gunnar would enjoy the challenge.",
      choices: [
        {
          text: "What is the hardest lesson in metalworking?",
          nextNodeId: "metals",
        },
        { text: "Do you work with Rannveig?", nextNodeId: "runeforge" },
        {
          text: "How does embersteel compare to the metals of Ironridge?",
          nextNodeId: "embersteel-work",
          requirements: [
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 75 },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    forge: {
      text:
        "The land provides materials that draw curious craftspeople from far away. Brandr and I " +
        "sometimes discuss tools until neither of us remembers why the conversation started. It is a " +
        "good place for someone who enjoys a difficult problem.",
      choices: [
        {
          text: "What is the hardest lesson in metalworking?",
          nextNodeId: "metals",
        },
        { text: "Do you work with Rannveig?", nextNodeId: "runeforge" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    metals: {
      text:
        "Knowing when you are ready for the next material. A difficult ore does not become easier " +
        "because you have admired it for a long time. Gunnar understands that better than most smiths I" +
        " know.",
      choices: [
        { text: "Do you work with Rannveig?", nextNodeId: "runeforge" },
        {
          text: "Gunnar and I investigated the Forgotten Forge. Could you help me understand the old work?",
          nextNodeId: "embersteel-work",
          requirements: [
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 75 },
          ],
        },
        {
          text: "What do you think the ancient smiths knew that we don't?",
          nextNodeId: "embersteel-work-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    runeforge: {
      text:
        "We speak often. I understand the ordinary work of metal, while she studies the old markings. " +
        "Sometimes I recognise the shape of an object she shows me, but that does not mean I understand" +
        " its purpose.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Make something worth the effort.",
      choices: [],
    },

    "embersteel-work": {
      text:
        "Gunnar's account has been on my mind. I can make metal useful under the conditions here, but " +
        "that doesn't mean I understand the old forge. Before we start guessing about lost techniques, " +
        "we should see what we know about the metal we can actually work.",
      choices: [
        {
          text: "What would you have me make?",
          nextNodeId: "embersteel-work-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "embersteel-work-request": {
      text:
        "Smelt twelve embersteel ingots using ore and coal, then forge an embersteel sword. You'll need" +
        " Smithing seventy-five for the ingots and seventy-six for the blade. Keep what you make. We " +
        "are testing our understanding of the craft, not making a payment to the forge.",
      choices: [
        {
          text: "I'll work the embersteel myself.",
          nextNodeId: "embersteel-work-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 75 },
          ],
          effects: [{ kind: "start-quest", questId: "fire-in-the-metal" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "embersteel-work-agreed": {
      text:
        "Good. Learn what the material does in your hands. I have no patience for a story about an " +
        "ancient smith's cleverness if the person telling it has never tried to work the metal in front" +
        " of them.",
      choices: [],
    },

    "embersteel-work-advice": {
      text:
        "Work twelve embersteel ingots first, then shape a sword. Embersteel ore and three coal per " +
        "ingot will get you started. Once you've done the work, we can discuss what you noticed without" +
        " relying entirely on the stories.",
      choices: [
        {
          text: "I've worked the embersteel and forged the sword.",
          nextNodeId: "embersteel-work-settled",
          requirements: [{ kind: "quest-ready", questId: "fire-in-the-metal" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "embersteel-work-settled": {
      text:
        "Good work. Ordinary tools and careful judgement have produced something worthwhile. That makes" +
        " me all the more curious about what the older forge was intended to do. Take what you've made." +
        " Perhaps the scholars will eventually give us something more than a smith's guesses about it.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "fire-in-the-metal" }],
    },

    "embersteel-work-afterwards": {
      text:
        "I don't even know whether they were smiths in the sense we use the word. Rannveig looks at the" +
        " markings, I look at the metal, and neither of us has found a reason to pretend we understand " +
        "both.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
