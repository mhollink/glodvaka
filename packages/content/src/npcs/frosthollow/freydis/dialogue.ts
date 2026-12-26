import type { DialogueDefinition } from "@glodvaka/domain";

export const freydisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The north is unforgiving, but it need not be your enemy.",
      choices: [
        {
          text: "What should I know about Frosthollow?",
          nextNodeId: "conversation",
        },
        {
          text: "How do people survive this far north?",
          nextNodeId: "settlement",
        },
        {
          text: "Have the frost wolves been troubling the roads?",
          nextNodeId: "northern-tracks",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        {
          text: "Have you heard about Hilda's discovery?",
          nextNodeId: "frozen-court",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "completed",
            },
          ],
        },
        {
          text: "What did you want me to investigate at the throne?",
          nextNodeId: "frozen-court-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "active",
            },
          ],
        },
        {
          text: "I've faced Hrimnir and returned.",
          nextNodeId: "frozen-court-settled",
          requirements: [
            { kind: "quest-ready", questId: "beyond-the-frozen-throne" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Prepare carefully. Even experienced expeditions can vanish here. Tyrvald once travelled with " +
        "mine, before he chose the southern wastes.",
      choices: [
        { text: "What happened to your expedition?", nextNodeId: "expedition" },
        {
          text: "What do you know of the Frozen Throne?",
          nextNodeId: "throne",
        },
        {
          text: "Have the wolves been behaving differently here?",
          nextNodeId: "northern-tracks",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    settlement: {
      text:
        "By refusing to let pride get in the way of helping one another. Stormvale keeps supplies, " +
        "Vintergard has a hearth, and the hunters know when to abandon a hunt. Alone, each of us would " +
        "have a much harder time.",
      choices: [
        { text: "What happened to your expedition?", nextNodeId: "expedition" },
        {
          text: "What do you know of the Frozen Throne?",
          nextNodeId: "throne",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    expedition: {
      text:
        "We set out to examine some old ruins. The deeper we went, the less the stories we had heard " +
        "agreed with what we saw. Tyrvald wanted to keep investigating; I wanted everyone to return " +
        "alive. Neither of us has quite forgotten the argument.",
      choices: [
        {
          text: "What do you know of the Frozen Throne?",
          nextNodeId: "throne",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    throne: {
      text:
        "Hilda knows the songs better than I do. I know that the name keeps drawing ambitious " +
        "travellers northward. A legend can make people take risks they would never accept for a sack " +
        "of silver.",
      choices: [
        {
          text: "Hilda and I found a token of the old court.",
          nextNodeId: "frozen-court",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "completed",
            },
          ],
        },
        {
          text: "Do you ever wonder what Hrimnir was guarding?",
          nextNodeId: "frozen-court-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Return safely. That is an order worth following.",
      choices: [],
    },

    "northern-tracks": {
      text:
        "Our hunters have noticed strange tracks that circle the roads. Sven works in " +
        "Rimewood Forest and has spent more time among the wolves than anyone I know. " +
        "If you have news from Goldvale, he is the person to speak with.",
      choices: [
        { text: "I'll seek out Sven.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "greeting" },
      ],
    },

    "frozen-court": {
      text:
        "I have, and I won't pretend I'm comfortable with what it suggests. The Frozen Throne is no " +
        "place for a hopeful historian with a song in his head. If there is anything to be learned " +
        "there, someone capable of returning needs to make the journey.",
      choices: [
        {
          text: "How would you approach it?",
          nextNodeId: "frozen-court-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "frozen-court-questions": {
      text:
        "Tyrvald and I travelled together once. We learned that two people can look at the same ruin " +
        "and draw entirely different conclusions. If you go, keep a record of what you actually " +
        "observe.",
      choices: [
        {
          text: "I'll return with what I actually see.",
          nextNodeId: "frozen-court-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "frozen-court-request": {
      text:
        "Prove yourself against ten frost jotnar at Jotun's Rest first. If you can handle that, face " +
        "Hrimnir at the Frozen Throne. I want to know what remains of the northern court, but I have no" +
        " use for a dead messenger. Bring suitable food and equipment and come back alive.",
      choices: [
        {
          text: "I'll make sure I can handle the approach first.",
          nextNodeId: "frozen-court-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-frozen-throne",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "completed",
            },
          ],
        },
        {
          text: "Is there anyone who has made such an expedition before?",
          nextNodeId: "frozen-court-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "frozen-court-agreed": {
      text:
        "Good. I once argued with Tyrvald over the value of pushing farther into a ruin. I stand by " +
        "what I told him then: we can return to a question another day, but not every traveller gets " +
        "another life.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "beyond-the-frozen-throne" }],
    },

    "frozen-court-advice": {
      text:
        "Jotun's Rest first, then Hrimnir. Deal with the ten frost jotnar before you attempt the Frozen" +
        " Throne. Your report matters more than anything you might carry away.",
      choices: [
        {
          text: "Where should I begin the expedition?",
          nextNodeId: "frozen-court-jotnar-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "beyond-the-frozen-throne",
              stageId: "jotnar",
            },
          ],
        },
        {
          text: "The approach is clear. What about the throne?",
          nextNodeId: "frozen-court-throne-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "beyond-the-frozen-throne",
              stageId: "throne",
            },
          ],
        },
        {
          text: "I've faced Hrimnir and returned.",
          nextNodeId: "frozen-court-settled",
          requirements: [
            { kind: "quest-ready", questId: "beyond-the-frozen-throne" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "frozen-court-settled": {
      text:
        "Sit down for a moment. Whatever the old king was, something of that age still has power in the" +
        " north. Hilda will have questions. I think Tyrvald ought to hear of this too, if you ever find" +
        " him in Ashenfields. He has watched dangerous places long enough to understand the difference " +
        "between a discovery and an answer.",
      choices: [],
      onEnter: [
        { kind: "complete-quest", questId: "beyond-the-frozen-throne" },
      ],
    },

    "frozen-court-afterwards": {
      text:
        "Often. A throne might be a seat of power, a monument or something people built around an older" +
        " place. I will not send more travellers there simply to settle my curiosity.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "frozen-court-jotnar-guidance": {
      text:
        "Jotun’s Rest, and ten frost jotnar. If the approach is too dangerous, the throne will be no " +
        "kinder.",
      choices: [
        { text: "I understand.", nextNodeId: "frozen-court-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "frozen-court-throne-guidance": {
      text:
        "Hrimnir waits at the Frozen Throne. Bring the supplies you know you need, and return with what" +
        " you observed rather than risking everything for a relic.",
      choices: [
        { text: "I understand.", nextNodeId: "frozen-court-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
