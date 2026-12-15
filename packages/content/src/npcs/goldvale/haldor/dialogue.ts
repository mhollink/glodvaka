import type { DialogueDefinition } from "@glodvaka/domain";

export const haldorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text:
        "A heavy pack is a poor companion on a long road. Though I suppose that depends on the quality " +
        "of the pack.",
      choices: [
        { text: "What do you trade in?", nextNodeId: "conversation" },
        {
          text: "You sound like you speak from experience.",
          nextNodeId: "old-pack",
        },
        { text: "What should I take on the road?", nextNodeId: "packing" },
        {
          text: "How is that workbench holding up?",
          nextNodeId: "pack-repairs-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the cloth and planks.",
          nextNodeId: "pack-repairs-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-burden-worth-carrying" },
          ],
        },
        { text: "Safe travels.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Provisions, travelling gear, the occasional curiosity. Arnulf sends me goods from the coast, " +
        "and I make sure they find their way inland. Travellers are always forgetting something.",
      choices: [
        { text: "What do they usually forget?", nextNodeId: "packing" },
        { text: "Have you travelled much yourself?", nextNodeId: "old-pack" },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        { text: "I see. Safe travels.", nextNodeId: "farewell" },
      ],
    },

    packing: {
      text:
        "Food, a decent weapon and enough room to carry whatever you find. That last part is often " +
        "overlooked. I have seen miners arrive with packs so full they could scarcely bring home a " +
        "handful of ore.",
      choices: [
        { text: "Has that ever happened to you?", nextNodeId: "old-pack" },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        {
          text: "Perhaps I could use a larger pack.",
          nextNodeId: "pack-repairs",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "not-started",
            },
          ],
        },
        { text: "I will bear that in mind.", nextNodeId: "farewell" },
      ],
    },

    "old-pack": {
      text:
        "Ha! On the road to Sunmead, a buckle gave way and everything I owned ended up in a ditch. " +
        "While I was gathering my belongings, a goat made off with my supper.",
      choices: [
        { text: "At least the goat ate well.", nextNodeId: "hungry-goat" },
        {
          text: "Did you manage to repair the pack?",
          nextNodeId: "reinforced-packs",
        },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        { text: "I hope your luck has improved.", nextNodeId: "farewell" },
      ],
    },

    "trade-routes": {
      text:
        "Certainly, provided you have a reason to go. Arnulf understands the coast better than I do, " +
        "while I know which inland villages need supplies. A merchant who knows only one market knows " +
        "only half his business.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Safe travels. Mind the buckles.",
      choices: [],
    },

    "hungry-goat": {
      text:
        "Better than I did that evening, certainly. I learned two things that day: never trust a cheap " +
        "buckle, and never turn your back on a hungry goat.",
      choices: [
        {
          text: "Do you make your own packs now?",
          nextNodeId: "reinforced-packs",
        },
        { text: "I will remember that.", nextNodeId: "farewell" },
      ],
    },

    "reinforced-packs": {
      text:
        "I did, eventually. I have been reinforcing my own packs ever since. A few travellers have " +
        "asked me to do the same for theirs, but I am running rather short of materials.",
      choices: [
        {
          text: "Could you reinforce mine as well?",
          nextNodeId: "pack-repairs",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "not-started",
            },
          ],
        },
        {
          text: "Can I come back for a larger pack later?",
          nextNodeId: "pack-repairs-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "completed",
            },
          ],
        },
        {
          text: "What materials are you missing?",
          nextNodeId: "pack-repairs-request",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "not-started",
            },
          ],
        },
        { text: "I hope you find what you need.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs": {
      text:
        "Let me have a look. Hmm. The stitching isn't bad, but there's certainly room for improvement. " +
        "I'd need to finish repairing my workbench and gather some cloth before I could do anything " +
        "worthwhile.",
      choices: [
        {
          text: "Perhaps I can help with that.",
          nextNodeId: "pack-repairs-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs-questions": {
      text:
        "Oakridge has a perfectly good sawmill. As for cloth, the outlaws around Goldvale tend to carry" +
        " scraps of it. I wouldn't recommend asking them politely, though.",
      choices: [
        {
          text: "I'll see what I can find.",
          nextNodeId: "pack-repairs-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "not-started",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs-request": {
      text:
        "Twelve birch planks would put my bench right, and ten scraps of cloth should be enough for the" +
        " repairs. Tell you what: bring me those, and I'll reinforce your pack without charging you a " +
        "single coin.",
      choices: [
        {
          text: "That sounds like a fair bargain.",
          nextNodeId: "pack-repairs-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-burden-worth-carrying",
              status: "not-started",
            },
          ],
        },
        {
          text: "Where could I find the materials?",
          nextNodeId: "pack-repairs-questions",
        },
        {
          text: "I will manage with this pack for now.",
          nextNodeId: "farewell",
        },
      ],
    },

    "pack-repairs-agreed": {
      text:
        "Excellent! I'll clear some space on the bench. And if you meet a goat on the road, keep an eye" +
        " on your lunch.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "a-burden-worth-carrying" }],
    },

    "pack-repairs-advice": {
      text:
        "Still a little wobbly. I can take the twelve birch planks and ten cloth scraps straight from " +
        "your bank, so don't strain yourself carrying the lot here. Bought supplies will do just as " +
        "well as anything you gather.",
      choices: [
        {
          text: "I've brought the cloth and planks.",
          nextNodeId: "pack-repairs-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-burden-worth-carrying" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "pack-repairs-settled": {
      text:
        "That's the stuff! Now, when you're ready, open my Trade window and claim the larger, " +
        "twenty-slot pack. The first upgrade is on me. The later ones will cost you coins, and you'll " +
        "need the Strength to carry them. No point selling you a pack bigger than you are.",
      choices: [],
      onEnter: [
        { kind: "complete-quest", questId: "a-burden-worth-carrying" },
        { kind: "set-flag", flagId: "haldor-backpack-upgrades-unlocked" },
      ],
    },

    "pack-repairs-afterwards": {
      text:
        "Any time. The first enlargement is free, and the later ones will be here when your Strength " +
        "and purse allow it. The goat is still somewhere out there, mind you. A larger pack just means " +
        "a larger lunch for it if you aren't careful.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
