import type { DialogueDefinition } from "@glodvaka/domain";

export const solveigDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A harbour runs on schedules, patience and a healthy distrust of the weather.",
      choices: [
        {
          text: "What passes through Northport?",
          nextNodeId: "conversation",
        },
        {
          text: "What keeps the harbour so busy?",
          nextNodeId: "work",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Fish, timber, provisions and more stories than cargo. Magnus knows the coast better than most captains who berth here.",
      choices: [
        {
          text: "What sort of captain is Magnus?",
          nextNodeId: "magnus",
        },
        {
          text: "Are there dangers along the coast?",
          nextNodeId: "raiders",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    work: {
      text: "A fishing crew wants provisions, a merchant wants news, and a captain wants someone else to take responsibility for a late arrival. I spend half my day finding people and the other half reminding them of what they agreed to do.",
      choices: [
        {
          text: "What sort of captain is Magnus?",
          nextNodeId: "magnus",
        },
        {
          text: "Are there dangers along the coast?",
          nextNodeId: "raiders",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    magnus: {
      text: "A capable one, when he remembers that a harbour is not his personal ship. He has strong opinions about the coastline and an even stronger opinion about other captains' opinions.",
      choices: [
        {
          text: "Are there dangers along the coast?",
          nextNodeId: "raiders",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    raiders: {
      text: "Certainly. The people near Raiders' Landing have reason to be wary, and not every vessel approaches with friendly intentions. Knut in Skjoldvik takes those troubles seriously. I prefer not to send unprepared travellers looking for them.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "A safe journey, and no delays if you can help it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
