import type { DialogueDefinition } from "@glodvaka/domain";
import { unnaturalHungerDialogueNodes } from "./an-unnatural-hunger";

export const yrsaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A pretty plant is not necessarily a harmless one.",
      choices: [
        { text: "How do I learn about herbs?", nextNodeId: "conversation" },
        {
          text: "Sven suggested I speak to you about the wolves.",
          nextNodeId: "root-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "howls-in-the-frost",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-roots",
              status: "not-started",
            },
          ],
        },
        {
          text: "Where should I continue the investigation?",
          nextNodeId: "root-referral",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-roots",
              status: "active",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Start by recognising what grows around you. Linn in Mossveil Woods is particularly good at " +
        "spotting things other gatherers overlook.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Take care with what you gather.",
      choices: [],
    },
    ...unnaturalHungerDialogueNodes,
  },
} satisfies DialogueDefinition;
