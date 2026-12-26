import type { DialogueDefinition } from "@glodvaka/domain";
import { aForagersEye } from "../../../quests/other/a-foragers-eye";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const linnDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Look beneath the leaves. The woods hide their smaller treasures well.",
      choices: [
        {
          text: "What do you look for?",
          nextNodeId: "conversation",
        },
        {
          text: "Could I help you with the mushroom gathering?",
          nextNodeId: "fungi-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-foragers-eye",
              status: "not-started",
            },
          ],
        },
        {
          text: "About the mushroom samples...",
          nextNodeId: "fungi-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-foragers-eye",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the mushrooms for you to compare.",
          nextNodeId: "fungi-finished",
          requirements: [{ kind: "quest-ready", questId: "a-foragers-eye" }],
          effects: [{ kind: "complete-quest", questId: "a-foragers-eye" }],
        },
        {
          text: "What did you learn from the samples?",
          nextNodeId: "fungi-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-foragers-eye",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },
    conversation: {
      text: "Fungi, mostly, and signs that tell me where they might grow. Yrsa and I often compare what we have found.",
      choices: [],
    },
    "fungi-offer": {
      text:
        "I'd be grateful for another pair of eyes. Chanterelles and morels both grow in these " +
        "woods, but they favour different patches. An experienced forager should learn where to " +
        "look, not merely what to look for.",
      choices: [
        { text: "How can I help compare them?", nextNodeId: "fungi-request" },
        { text: "Why compare where they grow?", nextNodeId: "fungi-reason" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "fungi-reason": {
      text:
        "A mushroom may be common in one part of the woods and absent a few steps away. The " +
        "fallen leaves, the soil and the trees all matter. If we pay attention to where we " +
        "gather, the woodland becomes a little less mysterious.",
      choices: [
        { text: "What should I gather?", nextNodeId: "fungi-request" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "fungi-request": {
      text:
        "Gather twenty-five chanterelles and twenty morels here in Mossveil Woods. Once you've " +
        "gathered both, give me ten of each for comparison. Keep the rest for your own cooking.",
      choices: [
        {
          text: "I'll gather both kinds and bring you some samples.",
          nextNodeId: "fungi-started",
          requirements: questStartRequirements(aForagersEye),
          effects: [{ kind: "start-quest", questId: "a-foragers-eye" }],
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "fungi-started": {
      text:
        "Look carefully among the leaves and near the trees. Bring the two kinds back once " +
        "you've gathered them yourself.",
      choices: [
        { text: "I'll begin gathering.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "fungi-progress": {
      text:
        "Twenty-five chanterelles and twenty morels gathered here in Mossveil Woods. Then bring " +
        "me ten of each. The rest are yours to keep.",
      choices: [
        {
          text: "The samples are ready.",
          nextNodeId: "fungi-finished",
          requirements: [{ kind: "quest-ready", questId: "a-foragers-eye" }],
          effects: [{ kind: "complete-quest", questId: "a-foragers-eye" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "fungi-finished": {
      text:
        "See how different the colours and shapes are? Even within one stretch of woodland, we " +
        "find rather different things growing. Thank you. Those you kept will make a good " +
        "supper.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll put the rest to good use.", nextNodeId: "farewell" },
      ],
    },
    "fungi-after": {
      text:
        "The woodland has more to teach us every season. I hope you'll keep looking beneath the " +
        "leaves, even when you're not gathering for me.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    farewell: {
      text: "Safe travels.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
