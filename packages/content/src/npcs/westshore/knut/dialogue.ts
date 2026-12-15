import type { DialogueDefinition } from "@glodvaka/domain";

export const knutDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The raiders are bold, but boldness is not the same as courage.",
      choices: [
        { text: "Have you served elsewhere?", nextNodeId: "conversation" },
        {
          text: "I've come from Ragnar's watch in Goldvale.",
          nextNodeId: "missing-manifest",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "completed",
            },
          ],
        },
        {
          text: "What should I look for at Raiders' Landing?",
          nextNodeId: "missing-manifest-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "active",
            },
          ],
        },
        {
          text: "I've recovered the captain's cargo manifest.",
          nextNodeId: "missing-manifest-settled",
          requirements: [{ kind: "quest-ready", questId: "the-coast-watch" }],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Ragnar and I once shared a watch in Goldvale. He took the inland roads, while I came here to " +
        "keep an eye on the coast.",
      choices: [
        {
          text: "Ragnar found a dispatch pointing to the coast.",
          nextNodeId: "missing-manifest",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "completed",
            },
          ],
        },
        {
          text: "Has the manifest helped the coast watch?",
          nextNodeId: "missing-manifest-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep your eyes on the road.",
      choices: [],
    },

    "missing-manifest": {
      text:
        "Ragnar, eh? He never sent word unless it was worth hearing. Cargo has been going missing here," +
        " and raiders seem to know exactly where it ought to arrive. I've begun to wonder who is " +
        "telling them what to look for.",
      choices: [
        {
          text: "Could we recover something that shows where the cargo goes?",
          nextNodeId: "missing-manifest-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "missing-manifest-request": {
      text:
        "Disrupt the landing parties first: twenty-five coastal raiders and fifteen raider archers. " +
        "Once they are thinned, search the raider captain for his cargo manifest. Bring that paper to " +
        "me. Names and destinations might do more good than another pile of weapons.",
      choices: [
        {
          text: "I'll see if I can get hold of the manifest.",
          nextNodeId: "missing-manifest-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-coast-watch" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "missing-manifest-agreed": {
      text:
        "Good. Don't rush the captain before the landing parties are dealt with. I promised Ragnar I'd " +
        "take any news he sent seriously; see that you make it back with yours.",
      choices: [],
    },

    "missing-manifest-advice": {
      text:
        "Deal with the raiders and archers first, then find the captain's manifest. I don't need " +
        "whatever trinkets he keeps. I need to know where those goods were supposed to go.",
      choices: [
        {
          text: "Which raiders do we need to deal with?",
          nextNodeId: "missing-manifest-landing-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "the-coast-watch",
              stageId: "landing",
            },
          ],
        },
        {
          text: "What should I look for on the captain?",
          nextNodeId: "missing-manifest-manifest-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "the-coast-watch",
              stageId: "manifest",
            },
          ],
        },
        {
          text: "I've recovered the captain's cargo manifest.",
          nextNodeId: "missing-manifest-settled",
          requirements: [{ kind: "quest-ready", questId: "the-coast-watch" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "missing-manifest-settled": {
      text:
        "These aren't random shipments. There are repeated destinations here, though some names mean " +
        "nothing to me. Solveig should hear about it. Ragnar was right to look past the men at the " +
        "camp; we still haven't found the whole chain.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-coast-watch" }],
    },

    "missing-manifest-afterwards": {
      text:
        "It has given us some routes worth watching. That isn't the same as knowing who planned the " +
        "raids, but it's a better start than chasing every sail that comes into view.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "missing-manifest-landing-guidance": {
      text:
        "Twenty-five of the coastal raiders and fifteen archers. Thin the landing parties first; only " +
        "then look for the captain’s papers.",
      choices: [
        { text: "I understand.", nextNodeId: "missing-manifest-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "missing-manifest-manifest-guidance": {
      text:
        "His cargo manifest. Not his ring, not his weapon. Something that records where the shipments " +
        "were meant to go.",
      choices: [
        { text: "I understand.", nextNodeId: "missing-manifest-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
