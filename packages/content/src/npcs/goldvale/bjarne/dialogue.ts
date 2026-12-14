import type { DialogueDefinition } from "@glodvaka/domain";

export const bjarneDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I once crossed the northern mountains with nothing but a sword and a sack of bread.",
      choices: [
        {
          text: "What was it like?",
          nextNodeId: "conversation",
        },
        {
          text: "Why did you stop adventuring?",
          nextNodeId: "retirement",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Cold enough to freeze the words in your mouth. Of course, the last time I told that story I had a cloak. Never let a good detail spoil a tale.",
      choices: [
        {
          text: "Did anything else happen in the mountains?",
          nextNodeId: "mountains",
        },
        {
          text: "Do you know Ragnar well?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    retirement: {
      text: "My knees began predicting the weather more accurately than the fishermen. Besides, I had spent years sleeping on stones and eating cold food. Astrid offered me a seat by the hearth, and for once I had the good sense to accept.",
      choices: [
        {
          text: "Did anything else happen in the mountains?",
          nextNodeId: "mountains",
        },
        {
          text: "Do you know Ragnar well?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    mountains: {
      text: "We met a guide who insisted a distant ridge was a sleeping giant. I laughed until I saw how badly he wanted us to turn back. These days I cannot remember whether it was the giant or the storm that frightened him.",
      choices: [
        {
          text: "Do you know Ragnar well?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    watch: {
      text: "I knew him when he thought a heavy sword could solve every problem. Now he worries about the people carrying the swords. That is a better kind of warrior, though I would never spoil his reputation by telling him so.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Come back when you have a story of your own.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
