import type { DialogueDefinition } from "@glodvaka/domain";

export const solveigDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A harbour runs on schedules, patience and a healthy distrust of the weather.",
      choices: [
        { text: "What passes through Northport?", nextNodeId: "conversation" },
        { text: "What keeps the harbour so busy?", nextNodeId: "work" },
        {
          text: "How are the harbour stores looking?",
          nextNodeId: "missing-provisions-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-harbour-in-need",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the bread and herring for the crews.",
          nextNodeId: "missing-provisions-settled",
          requirements: [{ kind: "quest-ready", questId: "a-harbour-in-need" }],
        },
        {
          text: "Have you had time to record Runa's account?",
          nextNodeId: "harbour-record-heard",
          requirements: [
            { kind: "quest-ready", questId: "beyond-the-grey-horizon" },
          ],
        },
        {
          text: "Magnus sent me to Runa. She told me about an unlit tower.",
          nextNodeId: "harbour-record-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "harbour",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Fish, timber, provisions and more stories than cargo. Magnus knows the coast better than most " +
        "captains who berth here.",
      choices: [
        { text: "What sort of captain is Magnus?", nextNodeId: "magnus" },
        { text: "Are there dangers along the coast?", nextNodeId: "raiders" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    work: {
      text:
        "A fishing crew wants provisions, a merchant wants news, and a captain wants someone else to " +
        "take responsibility for a late arrival. I spend half my day finding people and the other half " +
        "reminding them of what they agreed to do.",
      choices: [
        { text: "What sort of captain is Magnus?", nextNodeId: "magnus" },
        { text: "Are there dangers along the coast?", nextNodeId: "raiders" },
        {
          text: "Are the crews having trouble finding supplies?",
          nextNodeId: "missing-provisions",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-harbour-in-need",
              status: "not-started",
            },
          ],
        },
        {
          text: "Did the ships get away with enough provisions?",
          nextNodeId: "missing-provisions-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-harbour-in-need",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    magnus: {
      text:
        "A capable one, when he remembers that a harbour is not his personal ship. He has strong " +
        "opinions about the coastline and an even stronger opinion about other captains' opinions.",
      choices: [
        { text: "Are there dangers along the coast?", nextNodeId: "raiders" },
        {
          text: "Have there been any more accounts of the unlit tower?",
          nextNodeId: "unlit-tower-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-grey-horizon",
              status: "completed",
            },
          ],
        },
        {
          text: "Magnus sent me to Runa. She told me about an unlit tower.",
          nextNodeId: "harbour-record-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "harbour",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    raiders: {
      text:
        "Certainly. The people near Raiders' Landing have reason to be wary, and not every vessel " +
        "approaches with friendly intentions. Knut in Skjoldvik takes those troubles seriously. I " +
        "prefer not to send unprepared travellers looking for them.",
      choices: [
        {
          text: "Have the raids affected the harbour's stores?",
          nextNodeId: "missing-provisions",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-harbour-in-need",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "A safe journey, and no delays if you can help it.",
      choices: [],
    },

    "missing-provisions": {
      text:
        "Three crews came in expecting a delivery that never arrived. I can argue with a late captain, " +
        "but it does not put food in a sailor's hands. We need to provision the next ships without " +
        "waiting for the missing cargo to turn up.",
      choices: [
        {
          text: "Could I help restock the harbour?",
          nextNodeId: "missing-provisions-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "missing-provisions-request": {
      text:
        "Thirty loaves of bread and thirty cooked herring should keep the crews supplied for a while. " +
        "Bought or made, it makes no difference to hungry sailors. I can arrange delivery from your " +
        "bank when you bring the supplies.",
      choices: [
        {
          text: "I'll see to the provisions.",
          nextNodeId: "missing-provisions-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-harbour-in-need",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "a-harbour-in-need" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "missing-provisions-agreed": {
      text:
        "Thank you. That is one less conversation I have to have with a captain who insists his crew is" +
        " the only one worth feeding. Bring them to me here at Northport.",
      choices: [],
    },

    "missing-provisions-advice": {
      text:
        "Still short on bread and cooked herring. Thirty of each will make a useful difference to the " +
        "next ships leaving.",
      choices: [
        {
          text: "I've brought the bread and herring for the crews.",
          nextNodeId: "missing-provisions-settled",
          requirements: [{ kind: "quest-ready", questId: "a-harbour-in-need" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "missing-provisions-settled": {
      text:
        "Wonderful. We can put a proper load aboard the next ship without borrowing from the others. If" +
        " you see Knut, tell him I would rather not have to replace another missing shipment. You've " +
        "helped us keep the harbour moving.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "a-harbour-in-need" }],
    },

    "missing-provisions-afterwards": {
      text:
        "They did. One captain complained the bread was too fresh to keep; another asked if he could " +
        "buy more. There is no pleasing everybody on a harbour, but at least they were well fed when " +
        "they left.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "unlit-tower-settled": {
      text:
        "I will keep the account with the harbour logs, then. We may not have a new voyage yet, but " +
        "when we do, we will know which questions to ask. Thank you for taking the trouble to hear Runa" +
        " out, rather than bringing me a story of your own.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "beyond-the-grey-horizon" }],
    },

    "unlit-tower-afterwards": {
      text:
        "Still in the ledger, and not a word added about where the tower stood. If another captain sees" +
        " it, we will have something worth comparing with the new account.",
      choices: [
        { text: "I hope the next voyage goes well.", nextNodeId: "farewell" },
      ],
    },

    "harbour-record-discussion": {
      text:
        "Did she, now? Let me get the harbour ledger. It isn't often that two captains agree on a thing" +
        " without agreeing on where they saw it. What did Runa say about the stones around the tower?",
      choices: [
        {
          text: "The crews couldn't agree on their shape or where the tower stood. Only the unlit tower appeared in both accounts.",
          nextNodeId: "harbour-record-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "harbour",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beyond-the-grey-horizon",
              objectiveId: "harbour",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "harbour-record-heard": {
      text:
        "I'll write those details down exactly as you heard them. We can compare the next voyage with " +
        "what is here rather than with whatever story is being told in the tavern that week.",
      choices: [
        {
          text: "Will you keep Runa’s account in the harbour records?",
          nextNodeId: "unlit-tower-settled",
          requirements: [
            { kind: "quest-ready", questId: "beyond-the-grey-horizon" },
          ],
        },
        {
          text: "That sounds like a sensible record to keep.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
