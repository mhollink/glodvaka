import type { DialogueDefinition } from "@glodvaka/domain";

export const leifDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The fish have no interest in how impatient you are.",
      choices: [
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
          requirements: [
            {
              kind: "quest-status",
              questId: "a-fishermans-tale",
              status: "not-started",
            },
          ],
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
          requirements: [
            {
              kind: "quest-status",
              questId: "a-fishermans-tale",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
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
          requirements: [
            {
              kind: "quest-status",
              questId: "a-fishermans-tale",
              status: "not-started",
            },
          ],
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
          requirements: [
            {
              kind: "quest-status",
              questId: "a-fishermans-tale",
              status: "not-started",
            },
          ],
        },
        {
          text: "Do I need to start with pike instead?",
          nextNodeId: "river-supper-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "river-supper-agreed": {
      text:
        "Good. Start with the catch. Don't let a slow morning convince you the river is empty. If you " +
        "need practice at the hearth, Astrid's advice about flour and bread is worth remembering.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "a-fishermans-tale" }],
    },

    "river-supper-advice": {
      text:
        "If you haven't caught your twenty bream yet, stay with the river. After that, a hearth and a " +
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
        "won't have to depend on a merchant at every turn. If you ever make it to Westshore, ask Bergit" +
        " about coastal fish. The sea has lessons I can't teach you.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "a-fishermans-tale" }],
    },

    "river-supper-afterwards": {
      text:
        "That's good to hear. People often think the best fisherman is the one who lands the largest " +
        "fish. I reckon it's the one who seldom goes hungry.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
