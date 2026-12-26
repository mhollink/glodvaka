import type { DialogueDefinition } from "@glodvaka/domain";
import { aWebbedPath } from "../../../quests/other/a-webbed-path";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const akselDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The woods are never truly quiet if you know what to listen for.",
      choices: [
        {
          text: "What do you listen for?",
          nextNodeId: "conversation",
        },
        {
          text: "Have the woodland paths been quiet lately?",
          nextNodeId: "web-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-webbed-path",
              status: "not-started",
            },
          ],
        },
        {
          text: "About the spiders in the Greenwoods...",
          nextNodeId: "web-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-webbed-path",
              status: "active",
            },
          ],
        },
        {
          text: "The paths should be clear of spiders now.",
          nextNodeId: "web-finished",
          requirements: [{ kind: "quest-ready", questId: "a-webbed-path" }],
          effects: [{ kind: "complete-quest", questId: "a-webbed-path" }],
        },
        {
          text: "Are the woodcutters able to work again?",
          nextNodeId: "web-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-webbed-path",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },
    conversation: {
      text: "Birds, branches and changes in the wind. When everything falls silent at once, I tend to head back towards Greenhollow.",
      choices: [],
    },
    "web-offer": {
      text:
        "Too quiet in places. The smaller forest spiders have spun webs across the paths, and " +
        "their larger kin have nested beside the old trees. Woodcutters have started taking the " +
        "longer way round. Could you clear the worst of them?",
      choices: [
        { text: "How many have you seen?", nextNodeId: "web-request" },
        { text: "Are the paths dangerous?", nextNodeId: "web-advice" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "web-advice": {
      text:
        "The smaller spiders aren't much on their own, but the big ones can bite through a " +
        "careless traveller's clothes. Equip yourself before you set off. The webs are thickest " +
        "here in the Greenwoods.",
      choices: [
        { text: "I'll see what I can do.", nextNodeId: "web-request" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "web-request": {
      text:
        "Deal with forty forest spiders and fifteen of the giant spiders here in the " +
        "Greenwoods. That ought to open the paths again. Keep whatever silk you find; I have " +
        "more than enough webs in my beard.",
      choices: [
        {
          text: "I'll clear the woodland paths.",
          nextNodeId: "web-started",
          requirements: questStartRequirements(aWebbedPath),
          effects: [{ kind: "start-quest", questId: "a-webbed-path" }],
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "web-started": {
      text:
        "Thank you. Take care beneath the branches. I'll wait here until the woodcutters can " +
        "pass safely.",
      choices: [
        { text: "I'll be careful.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "web-progress": {
      text:
        "Forty forest spiders and fifteen giant spiders. Both kinds nest here in the " +
        "Greenwoods, so you needn't travel far.",
      choices: [
        {
          text: "I've cleared the paths.",
          nextNodeId: "web-finished",
          requirements: [{ kind: "quest-ready", questId: "a-webbed-path" }],
          effects: [{ kind: "complete-quest", questId: "a-webbed-path" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "web-finished": {
      text:
        "I can hear the axes again. That's a fine sound after all that quiet. Thank you; the " +
        "woodcutters will be glad to take the shorter path home.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "Until next time.", nextNodeId: "farewell" },
      ],
    },
    "web-after": {
      text:
        "The paths are clearer and the woodcutters have returned to their trees. That is all I " +
        "ask of a good day.",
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
