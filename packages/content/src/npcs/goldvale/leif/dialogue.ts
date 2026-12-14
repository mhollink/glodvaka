import type { DialogueDefinition } from "@glodvaka/domain";

export const leifDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The fish have no interest in how impatient you are.",
      choices: [
        {
          text: "Have you always fished here?",
          nextNodeId: "conversation",
        },
        {
          text: "What can I catch in the Elden River?",
          nextNodeId: "river",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "I spent years fishing with Rolf on the Greywater Coast. These days I prefer a river that does not try to swallow my boat.",
      choices: [
        {
          text: "Why did you leave the coast?",
          nextNodeId: "rolf",
        },
        {
          text: "What makes a good fisherman?",
          nextNodeId: "patience",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    river: {
      text: "Pike and bream are found here. A pike looks as though it resents being caught, while a bream looks surprised by the whole affair. Start with whichever catch your fishing experience allows.",
      choices: [
        {
          text: "Why did you leave the coast?",
          nextNodeId: "rolf",
        },
        {
          text: "What makes a good fisherman?",
          nextNodeId: "patience",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    rolf: {
      text: "Rolf could sleep while the boat rolled and creaked. I lay awake wondering which plank would fail first. Eventually I decided that I liked fishing more than I liked being at sea.",
      choices: [
        {
          text: "What makes a good fisherman?",
          nextNodeId: "patience",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    patience: {
      text: "Knowing when to persevere and when to change your plans. People get so caught up in chasing the next fish that they forget whether they have room to carry it home.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Good fishing, traveller.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
