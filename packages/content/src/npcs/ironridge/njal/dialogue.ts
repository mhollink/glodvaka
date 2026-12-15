import type { DialogueDefinition } from "@glodvaka/domain";

export const njalDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I am not going back down there. Not until someone knows what we uncovered.",
      choices: [
        { text: "What happened in the mine?", nextNodeId: "conversation" },
        { text: "How are you feeling now?", nextNodeId: "recovery" },
        {
          text: "Is there anything else you remember about the pendant?",
          nextNodeId: "missing-friend-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "active",
            },
          ],
        },
        {
          text: "Could we finish talking about Rurik's findings?",
          nextNodeId: "news-of-the-pendant-heard",
          requirements: [
            { kind: "quest-ready", questId: "beneath-the-broken-pick" },
          ],
        },
        {
          text: "I've come back from Rurik with news of the pendant.",
          nextNodeId: "news-of-the-pendant-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "return",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "The rock gave way into an older passage. We heard something moving beyond it, and I was the " +
        "last to make it back outside.",
      choices: [
        { text: "What did the passage look like?", nextNodeId: "passage" },
        { text: "Has anyone investigated since?", nextNodeId: "return" },
        {
          text: "Were you able to get everyone out?",
          nextNodeId: "missing-friend",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    recovery: {
      text:
        "I can put weight on my leg again, which is an improvement. Bragi would tell me to rest, but " +
        "sitting here gives me too much time to think about the men who were with me.",
      choices: [
        { text: "What did the passage look like?", nextNodeId: "passage" },
        { text: "Has anyone investigated since?", nextNodeId: "return" },
        {
          text: "I've come back from Rurik with news of the pendant.",
          nextNodeId: "news-of-the-pendant-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "return",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    passage: {
      text:
        "It did not resemble the workings we had been digging. The walls were fitted stone, with " +
        "shallow marks near an opening. I had time to notice that much before everyone began shouting.",
      choices: [
        { text: "Has anyone investigated since?", nextNodeId: "return" },
        {
          text: "Was anyone still inside when you escaped?",
          nextNodeId: "missing-friend",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "not-started",
            },
          ],
        },
        {
          text: "How are you holding up, Njal?",
          nextNodeId: "missing-friend-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    return: {
      text:
        "I have told people what I remember, but the accounts from the mine are muddled. Rurik might " +
        "know whether the old passages have any relation to the ruins. I would rather wait for someone " +
        "sensible than send another eager miner into trouble.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Mind your footing near the workings.",
      choices: [],
    },

    "missing-friend": {
      text:
        "No. I don't remember much about the way back. I remember a man checking a small brass pendant " +
        "just before the wall broke open. He'd worn it every day for years. I keep thinking I might " +
        "recognise it if I saw it again.",
      choices: [
        {
          text: "Would you want someone to look for it?",
          nextNodeId: "missing-friend-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "missing-friend-questions": {
      text:
        "Not his name, I don't think. Perhaps something from the survey. Rurik would know better than I" +
        " do, and I don't trust my memory of that day enough to pretend otherwise.",
      choices: [
        {
          text: "I'll take the pendant to Rurik if I find it.",
          nextNodeId: "missing-friend-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "not-started",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "missing-friend-request": {
      text:
        "I don't want anyone making promises they can't keep. Clear twenty of the rogue miners at " +
        "Broken Pick Mine; then search for the pendant among them. If you find it, take it to Rurik in " +
        "Stonehelm. He knows the marks people use in the old workings. Come back and tell me what he " +
        "says, even if it is nothing.",
      choices: [
        {
          text: "I won't promise more than I can do. I'll look.",
          nextNodeId: "missing-friend-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "not-started",
            },
          ],
        },
        {
          text: "What did the markings look like?",
          nextNodeId: "missing-friend-questions",
        },
        {
          text: "I do not want to make a promise I cannot keep.",
          nextNodeId: "farewell",
        },
      ],
    },

    "missing-friend-agreed": {
      text:
        "Thank you. I thought I would never ask anybody to go back in there. Keep yourself safe. " +
        "Whatever you find, I would rather hear it from you than hear that another person never " +
        "returned.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "beneath-the-broken-pick" }],
    },

    "missing-friend-advice": {
      text:
        "Brass. Dented, with lines on it I never understood. The miners won't give you an easy time; " +
        "deal with twenty of them first, then look for the pendant and take it to Rurik. Don't come " +
        "back with a guess if he can tell you something useful.",
      choices: [
        {
          text: "I've come back from Rurik with news of the pendant.",
          nextNodeId: "news-of-the-pendant-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "return",
            },
          ],
        },
        {
          text: "I am about to go into the mine.",
          nextNodeId: "missing-friend-clear-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "beneath-the-broken-pick",
              stageId: "clear",
            },
          ],
        },
        {
          text: "What do I do if I find the pendant?",
          nextNodeId: "missing-friend-pendant-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "beneath-the-broken-pick",
              stageId: "pendant",
            },
          ],
        },
        {
          text: "I have taken the pendant to Rurik.",
          nextNodeId: "missing-friend-return-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "beneath-the-broken-pick",
              stageId: "return",
            },
          ],
        },
        {
          text: "Could we finish talking about Rurik's findings?",
          nextNodeId: "news-of-the-pendant-heard",
          requirements: [
            { kind: "quest-ready", questId: "beneath-the-broken-pick" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "missing-friend-settled": {
      text:
        "No. You've done more than I could have asked. I may never know exactly what happened, but now " +
        "there is something for Rurik to investigate that isn't just my memory of the dark. Take this; " +
        "I had put it aside for the day somebody could help.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "beneath-the-broken-pick" }],
    },

    "missing-friend-afterwards": {
      text:
        "Some days are easier than others. I still haven't been back below ground. For now, knowing " +
        "someone will look into what happened is enough.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "news-of-the-pendant-discussion": {
      text:
        "You found it, then? Forgive me. I've spent so long wondering what happened down there that I " +
        "don't quite know what to ask now. Was Rurik able to tell you anything about the marks?",
      choices: [
        {
          text: "He recognised an old surveyor's notation. He wants to examine the passage with Ketil when it's safe.",
          nextNodeId: "news-of-the-pendant-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "return",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beneath-the-broken-pick",
              objectiveId: "return",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "news-of-the-pendant-heard": {
      text:
        "A surveyor's mark. I had thought it was something my friend had put there himself. I had " +
        "forgotten how it felt to have even a small answer. Let me sit here a while. It means a great " +
        "deal that somebody else will look into it.",
      choices: [
        {
          text: "I've told you what Rurik learned. Is there anything else I can do?",
          nextNodeId: "missing-friend-settled",
          requirements: [
            { kind: "quest-ready", questId: "beneath-the-broken-pick" },
          ],
        },
        {
          text: "Take your time. I'm not going anywhere just yet.",
          nextNodeId: "farewell",
        },
      ],
    },

    "missing-friend-clear-guidance": {
      text:
        "Stay where the rogue miners are. Twenty of them first, then look for the pendant. I have " +
        "already lost enough friends to that place.",
      choices: [
        { text: "I understand.", nextNodeId: "missing-friend-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "missing-friend-pendant-guidance": {
      text:
        "Take it to Rurik in Stonehelm. I will not recognise the markings any better now than I did " +
        "then. Let him see the real thing.",
      choices: [
        { text: "I understand.", nextNodeId: "missing-friend-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "missing-friend-return-guidance": {
      text: "And? Please tell me what he said when you are ready. I have been waiting a long time.",
      choices: [
        { text: "I understand.", nextNodeId: "missing-friend-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
