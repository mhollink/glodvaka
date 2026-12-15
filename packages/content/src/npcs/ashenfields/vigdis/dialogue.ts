import type { DialogueDefinition } from "@glodvaka/domain";

export const vigdisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Ash is not always an ending. Sometimes it is what remains to be remembered.",
      choices: [
        { text: "What do your traditions teach?", nextNodeId: "conversation" },
        { text: "What does faith mean here?", nextNodeId: "faith" },
        {
          text: "What should I remember at the Crucible?",
          nextNodeId: "crucible-questions-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "embers-of-a-forgotten-age",
              status: "active",
            },
          ],
        },
        {
          text: "I've faced Varkadr and returned from the Crucible.",
          nextNodeId: "crucible-questions-settled",
          requirements: [
            { kind: "quest-ready", questId: "embers-of-a-forgotten-age" },
          ],
        },
        {
          text: "Gerd asked me to bring you this seal from the citadel.",
          nextNodeId: "oath-on-metal-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-scorched-record",
              objectiveId: "seal",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "That destruction and renewal belong to the same world. Our stories speak of a great burning, " +
        "but people disagree on what it meant.",
      choices: [
        {
          text: "What do the stories say about the great burning?",
          nextNodeId: "burning",
        },
        {
          text: "Do people elsewhere share your beliefs?",
          nextNodeId: "other-beliefs",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    faith: {
      text:
        "To remember what we owe the living and the dead. In Ashenfields that feels particularly " +
        "important. The heat may make us impatient, but it does not excuse abandoning those who depend " +
        "on us.",
      choices: [
        {
          text: "What do the stories say about the great burning?",
          nextNodeId: "burning",
        },
        {
          text: "Do people elsewhere share your beliefs?",
          nextNodeId: "other-beliefs",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    burning: {
      text:
        "Some call it punishment, others the end of an age. One version speaks of people who thought " +
        "their own knowledge made them untouchable. I do not know which parts are history and which are" +
        " lessons added by those who survived.",
      choices: [
        {
          text: "Do people elsewhere share your beliefs?",
          nextNodeId: "other-beliefs",
        },
        {
          text: "Gerd and I found a seal connected to an old oath. Ivar has also been studying embersteel.",
          nextNodeId: "crucible-questions",
          requirements: [
            {
              kind: "quest-status",
              questId: "embers-of-a-forgotten-age",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "completed",
            },
          ],
        },
        {
          text: "Do you think we will ever know why the land burned?",
          nextNodeId: "crucible-questions-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "embers-of-a-forgotten-age",
              status: "completed",
            },
          ],
        },
        {
          text: "Gerd asked me to bring you this seal from the citadel.",
          nextNodeId: "oath-on-metal-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-scorched-record",
              objectiveId: "seal",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    "other-beliefs": {
      text:
        "Idun in Yggard preserves many traditions that sound familiar to me. We do not always tell the " +
        "same stories in the same way. That does not make one of us less worthy of listening to the " +
        "other.",
      choices: [
        {
          text: "Could the old stories and the surviving craft have something in common?",
          nextNodeId: "crucible-questions",
          requirements: [
            {
              kind: "quest-status",
              questId: "embers-of-a-forgotten-age",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "completed",
            },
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

    farewell: {
      text: "May the embers remind you of home.",
      choices: [],
    },

    "crucible-questions": {
      text:
        "We have the mark on a seal, stories of an oath and metal that has endured this land. None of " +
        "those tells us who was responsible for the great burning, or even whether anyone intended it. " +
        "There are places in the wastes that may help us understand what survived. I hesitate to ask " +
        "another person to visit them, knowing what guards them.",
      choices: [
        {
          text: "Where would you look for answers?",
          nextNodeId: "crucible-questions-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "crucible-questions-questions": {
      text:
        "Because understanding the past may help us avoid repeating its mistakes. But I would never put" +
        " that hope above a person's life. If the danger is too great, wait until you are ready or " +
        "leave the question to someone else.",
      choices: [
        {
          text: "I'll go when I am prepared.",
          nextNodeId: "crucible-questions-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "embers-of-a-forgotten-age",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "crucible-questions-request": {
      text:
        "Surtr's Hollow, first. Confront ten fire jotnar and ten infernal guardians. If you are " +
        "prepared after that, face Varkadr at the Eternal Crucible. Return with an account of what you " +
        "saw, not a declaration that you know what happened to this land. We have had enough " +
        "generations of certainty built on things nobody could prove.",
      choices: [
        {
          text: "I'll go only as far as I can safely manage.",
          nextNodeId: "crucible-questions-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "embers-of-a-forgotten-age",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "fire-in-the-metal",
              status: "completed",
            },
          ],
        },
        {
          text: "Why should we risk anything for an answer that may never come?",
          nextNodeId: "crucible-questions-questions",
        },
        {
          text: "I am not yet prepared to go that far.",
          nextNodeId: "farewell",
        },
      ],
    },

    "crucible-questions-agreed": {
      text:
        "That is a better promise than a vow to bring me an answer. Make sure your food and equipment " +
        "are equal to the dangers before you go. The old stories can wait a little longer; I would " +
        "rather add no new names to those we remember.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "embers-of-a-forgotten-age" }],
    },

    "crucible-questions-advice": {
      text:
        "Surtr's Hollow comes first: the fire jotnar and their guardians. Only then attempt Varkadr at " +
        "the Eternal Crucible. Observe what you can, and return alive. A surviving witness matters more" +
        " to me than an impressive tale.",
      choices: [
        {
          text: "What should I face in Surtr’s Hollow?",
          nextNodeId: "crucible-questions-hollow-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "embers-of-a-forgotten-age",
              stageId: "hollow",
            },
          ],
        },
        {
          text: "I am ready to approach the Eternal Crucible.",
          nextNodeId: "crucible-questions-crucible-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "embers-of-a-forgotten-age",
              stageId: "crucible",
            },
          ],
        },
        {
          text: "I've faced Varkadr and returned from the Crucible.",
          nextNodeId: "crucible-questions-settled",
          requirements: [
            { kind: "quest-ready", questId: "embers-of-a-forgotten-age" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "crucible-questions-settled": {
      text:
        "Then sit here awhile. You have looked on things that most of us know only through stories, and" +
        " returned with more than a story of victory. We cannot yet explain the burning, but we have " +
        "learned something of what still endures. I will share your account with Idun and keep the " +
        "uncertainties in it. May those who come after us ask their questions with the same care.",
      choices: [],
      onEnter: [
        { kind: "complete-quest", questId: "embers-of-a-forgotten-age" },
      ],
    },

    "crucible-questions-afterwards": {
      text:
        "Perhaps. If we do, I hope the truth makes us more careful with what we learn, rather than more" +
        " certain of our own power. For now, the living still need food, shelter and one another. Those" +
        " are questions we know how to answer.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "oath-on-metal-discussion": {
      text:
        "Put it here in the light. The shape reminds me of something in the old accounts, though I have" +
        " never held it in my hands before. May I keep the seal for a while to compare it with the " +
        "stories?",
      choices: [
        {
          text: "Of course. What does the mark remind you of?",
          nextNodeId: "oath-on-metal-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-scorched-record",
              objectiveId: "seal",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "the-scorched-record",
              objectiveId: "seal",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "oath-on-metal-heard": {
      text:
        "An oath. Some versions of the burning speak of such a mark, but that does not prove that the " +
        "oath was broken, or that its breaking caused the burning. Tell Gerd precisely that. I would " +
        "rather he record the doubt than turn this into a certainty we do not possess.",
      choices: [
        {
          text: "I'll tell him what you said, including the doubt.",
          nextNodeId: "farewell",
        },
      ],
    },

    "crucible-questions-hollow-guidance": {
      text:
        "Ten fire jotnar and ten infernal guardians. Leave the Crucible alone until you have proven " +
        "that you can handle those dangers.",
      choices: [
        { text: "I understand.", nextNodeId: "crucible-questions-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "crucible-questions-crucible-guidance": {
      text:
        "Face Varkadr if you are prepared. Whatever you see, remember it faithfully. No account of the " +
        "old burning is worth another life.",
      choices: [
        { text: "I understand.", nextNodeId: "crucible-questions-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
