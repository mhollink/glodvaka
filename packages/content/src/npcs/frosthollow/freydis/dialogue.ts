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
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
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
  },
} satisfies DialogueDefinition;
