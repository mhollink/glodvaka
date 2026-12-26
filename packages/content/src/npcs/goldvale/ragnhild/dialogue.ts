import type { DialogueDefinition } from "@glodvaka/domain";
import { aStrongerHand } from "../../../quests/other/a-stronger-hand";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const ragnhildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Torsten says I should listen to the hammer instead of talking over it.",
      choices: [
        {
          text: "How is your training going?",
          nextNodeId: "conversation",
        },
        {
          text: "Has Torsten given you any work of your own?",
          nextNodeId: "pickaxe-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-stronger-hand",
              status: "not-started",
            },
          ],
        },
        {
          text: "About the quarry's order...",
          nextNodeId: "pickaxe-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-stronger-hand",
              status: "active",
            },
          ],
        },
        {
          text: "Ulf was pleased with the pickaxes.",
          nextNodeId: "pickaxe-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-stronger-hand",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },
    conversation: {
      text: "Better than last winter. I can tell when a piece is ready by the way it rings, though he still checks my work.",
      choices: [],
    },
    "pickaxe-offer": {
      text:
        "He has! Ulf needs four new iron pickaxes for the quarry. Torsten says a good order is " +
        "a chance to prove that we can produce tools other people trust. I could use another " +
        "pair of hands, if you know how to work iron.",
      choices: [
        { text: "What do you need me to make?", nextNodeId: "pickaxe-request" },
        { text: "How are iron pickaxes made?", nextNodeId: "pickaxe-advice" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "pickaxe-advice": {
      text:
        "Two iron ingots and an oak handle for each head. You can mine iron at Riverbend Quarry " +
        "and find oak in the Greenwoods. Shape the handles at a workshop, then bring them to a " +
        "forge. Practice working iron before you take on an order.",
      choices: [
        { text: "Let's discuss the order.", nextNodeId: "pickaxe-request" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "pickaxe-request": {
      text:
        "Forge five iron pickaxes. Four are for Ulf's workers at Riverbend Quarry. The fifth is " +
        "for you; I don't expect you to help improve everyone else's tools while neglecting " +
        "your own.",
      choices: [
        {
          text: "I'll forge the pickaxes and deliver the order.",
          nextNodeId: "pickaxe-started",
          requirements: questStartRequirements(aStrongerHand),
          effects: [{ kind: "start-quest", questId: "a-stronger-hand" }],
        },
        { text: "What materials do I need?", nextNodeId: "pickaxe-advice" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "pickaxe-started": {
      text:
        "Excellent! Take the four finished pickaxes straight to Ulf at Riverbend Quarry. He'll " +
        "know what they're for. Keep the spare for your own work.",
      choices: [
        { text: "I'll get to the forge.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "pickaxe-progress": {
      text:
        "Forge five iron pickaxes yourself. When that's done, give four to Ulf at Riverbend " +
        "Quarry and keep the fifth.",
      choices: [
        { text: "How do I make them?", nextNodeId: "pickaxe-advice" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "pickaxe-after": {
      text:
        "Torsten says Ulf sent word that the tools are sound. He didn't smile, but he checked " +
        "the order book twice. I think that means he's pleased. Thank you for helping me.",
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
