import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { aFishermansTale } from "../../../quests/tutorials/005-a-fishermans-tale";

export const leifDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The fish have no interest in how impatient you are.",
      choices: [
        {
          text: "Could you teach me how to catch my own food?",
          nextNodeId: "river-supper",
          requirements: questStartRequirements(aFishermansTale),
        },
        { text: "Have you always fished here?", nextNodeId: "conversation" },
        { text: "What can I catch in the Elden River?", nextNodeId: "river" },
        {
          text: "Any advice for preparing my catch?",
          nextNodeId: "river-supper-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-fishermans-tale",
              status: "active",
            },
          ],
        },
        {
          text: "I've caught and cooked the bream.",
          nextNodeId: "river-supper-settled",
          requirements: [{ kind: "quest-ready", questId: "a-fishermans-tale" }],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "I spent years fishing with Rolf on the Greywater Coast. These days I prefer a river that does " +
        "not try to swallow my boat.",
      choices: [
        { text: "Why did you leave the coast?", nextNodeId: "rolf" },
        { text: "What makes a good fisherman?", nextNodeId: "patience" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    river: {
      text:
        "Pike and bream are found here. A pike looks as though it resents being caught, while a bream " +
        "looks surprised by the whole affair. Start with whichever catch your fishing experience " +
        "allows.",
      choices: [
        { text: "Why did you leave the coast?", nextNodeId: "rolf" },
        { text: "What makes a good fisherman?", nextNodeId: "patience" },
        {
          text: "Could I catch my own supper here?",
          nextNodeId: "river-supper",
          requirements: questStartRequirements(aFishermansTale),
        },
        {
          text: "I've been eating well since our lesson.",
          nextNodeId: "river-supper-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-fishermans-tale",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    rolf: {
      text:
        "Rolf could sleep while the boat rolled and creaked. I lay awake wondering which plank would " +
        "fail first. Eventually I decided that I liked fishing more than I liked being at sea.",
      choices: [
        { text: "What makes a good fisherman?", nextNodeId: "patience" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    patience: {
      text:
        "Knowing when to persevere and when to change your plans. People get so caught up in chasing " +
        "the next fish that they forget whether they have room to carry it home.",
      choices: [
        {
          text: "Would you teach me to fish for food?",
          nextNodeId: "river-supper",
          requirements: questStartRequirements(aFishermansTale),
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    "old-rod-question": {
      text: "I've a spare rod in the reeds. It isn't pretty, but the line is good. Take it when you're ready to fish and bring it to a bank to equip it.",
      choices: [
        {
          text: "I'd be grateful for that.",
          nextNodeId: "river-supper-agreed",
          requirements: questStartRequirements(aFishermansTale),
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },

    "next-meal": {
      text: "Bjarne in Eldenvik knows a few ways to make a proper meal out of bread and fish. You'll need Cooking twelve and Foraging five for his lesson. Bake a few more loaves and gather wheat if you need the practice.",
      choices: [{ text: "I'll look for Bjarne.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Good fishing, traveller.",
      choices: [],
    },

    "river-supper": {
      text:
        "Of course. When I first started, I spent more time staring at the water than actually catching" +
        " anything. Bread kept me alive then, but fish make a welcome change once you've learned how to" +
        " prepare them.",
      choices: [
        {
          text: "Which fish should I start with?",
          nextNodeId: "river-supper-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "river-supper-questions": {
      text:
        "Not yet. Pike take more experience to catch. Bream are an honest beginning, and they make a " +
        "perfectly respectable supper.",
      choices: [
        {
          text: "Bream it is. I'll give it a try.",
          nextNodeId: "river-supper-agreed",
          requirements: questStartRequirements(aFishermansTale),
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "river-supper-request": {
      text:
        "Bream. They're forgiving enough for a beginner. Catch twenty here in the Elden River, then " +
        "cook twenty at a hearth. You'll need Cooking level five before you can cook them properly. " +
        "They're yours to eat; I won't take a single one.",
      choices: [
        {
          text: "I'll give it a try.",
          nextNodeId: "river-supper-agreed",
          requirements: questStartRequirements(aFishermansTale),
        },
        {
          text: "Surely I can handle a pike?",
          nextNodeId: "river-supper-questions",
        },
        {
          text: "I don't have a fishing rod.",
          nextNodeId: "old-rod-question",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "river-supper-agreed": {
      text:
        "Here, take my old rod. Equip it at a bank before casting your first line. " +
        "Catch twenty bream here, then cook them at a hearth. Don't let a slow morning convince you the river is empty.",
      choices: [
        { text: "Thanks, Leif.", nextNodeId: "farewell" },
        { text: "A full day's catch coming up.", nextNodeId: "farewell" },
      ],
      onEnter: [
        { kind: "start-quest", questId: aFishermansTale.id },
        { kind: "give-item", itemId: "old-rod", quantity: 1 },
      ],
    },

    "river-supper-advice": {
      text:
        "Equip your rod at a bank if you haven't already. If you haven't caught twenty bream yet, stay with the river. After that, a hearth and a " +
        "little cooking practice are all you need. Cook twenty, and keep the food for the road.",
      choices: [
        {
          text: "I've caught and cooked the bream.",
          nextNodeId: "river-supper-settled",
          requirements: [{ kind: "quest-ready", questId: "a-fishermans-tale" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "river-supper-settled": {
      text:
        "Then you've learned something worth keeping. A traveller who can feed himself from a river " +
        "won't have to depend on a merchant at every turn. Keep some of those cooked bream for your next meal.",
      choices: [
        {
          text: "What else can I make with my catch?",
          nextNodeId: "next-meal",
        },
        {
          text: "I think I've had enough plain fish for a while.",
          nextNodeId: "next-meal",
        },
        { text: "Thank you for teaching me.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "complete-quest", questId: "a-fishermans-tale" }],
    },

    "river-supper-afterwards": {
      text:
        "That's good to hear. People often think the best fisherman is the one who lands the largest " +
        "fish. I reckon it's the one who seldom goes hungry.",
      choices: [
        {
          text: "What else can I make with my catch?",
          nextNodeId: "next-meal",
        },
        { text: "Until next time.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
