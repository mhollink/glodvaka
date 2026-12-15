import type { DialogueDefinition } from "@glodvaka/domain";

export const livDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You are a guest in these woods, even if nobody is here to welcome you.",
      choices: [
        {
          text: "What should travellers remember?",
          nextNodeId: "conversation",
        },
        {
          text: "Are the woodland paths still dangerous?",
          nextNodeId: "forest-danger-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "active",
            },
          ],
        },
        {
          text: "The wolves and forest wraiths have been dealt with.",
          nextNodeId: "forest-danger-settled",
          requirements: [{ kind: "quest-ready", questId: "the-wardens-path" }],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Take what you need and pay attention to your surroundings. Some places in Eldermoor have stood" +
        " untouched for very good reasons.",
      choices: [
        {
          text: "What dangers should I watch for on the paths?",
          nextNodeId: "forest-danger",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "not-started",
            },
          ],
        },
        {
          text: "Have the paths become quieter?",
          nextNodeId: "forest-danger-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Stay on the paths you know.",
      choices: [],
    },

    "forest-danger": {
      text:
        "Some walkers have returned shaken by creatures that used to keep well away from people. Wolves" +
        " have become corrupted, and there are shapes among the trees that don't behave like animals. I" +
        " can guide people away from dangerous paths, but I cannot be on all of them at once.",
      choices: [
        {
          text: "Could I help make those paths safer?",
          nextNodeId: "forest-danger-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "forest-danger-request": {
      text:
        "Deal with twenty-five corrupted wolves in Duskgrove first, then fifteen forest wraiths. I am " +
        "asking you to protect travellers, not disturb every old stone you find. Leave the sanctuaries " +
        "alone until we know more about them.",
      choices: [
        {
          text: "I'll stick to Duskgrove and help with the creatures there.",
          nextNodeId: "forest-danger-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-wardens-path" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "forest-danger-agreed": {
      text:
        "Good. Watch what is around you. If an encounter costs you all your food, turn back. These " +
        "woods have endured far worse than a traveller deciding to return another day.",
      choices: [],
    },

    "forest-danger-advice": {
      text:
        "Duskgrove is our concern for now. Thin the corrupted wolves before dealing with the forest " +
        "wraiths. The old sanctuaries can wait; the people using the ordinary paths cannot.",
      choices: [
        {
          text: "The wolves and forest wraiths have been dealt with.",
          nextNodeId: "forest-danger-settled",
          requirements: [{ kind: "quest-ready", questId: "the-wardens-path" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "forest-danger-settled": {
      text:
        "That gives the walkers a little room to breathe. I won't say the forest is safe, but it is " +
        "safer than it was. Soren notices changes that escape most people. If you speak to him, you " +
        "might find another perspective on what you've seen.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-wardens-path" }],
    },

    "forest-danger-afterwards": {
      text:
        "Some of them. The woods are never truly quiet, and that is as it should be. I am more " +
        "concerned when a familiar sound disappears than when a new one appears.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
