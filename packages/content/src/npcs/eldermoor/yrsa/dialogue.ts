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
        {
          text: "Which plants did you want to compare?",
          nextNodeId: "field-notes-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-herbalists-ledger",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the specimens for your ledger.",
          nextNodeId: "field-notes-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-herbalists-ledger" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Start by recognising what grows around you. Linn in Mossveil Woods is particularly good at " +
        "spotting things other gatherers overlook.",
      choices: [
        {
          text: "Would more specimens help you teach me about the plants?",
          nextNodeId: "field-notes-request",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-herbalists-ledger",
              status: "not-started",
            },
          ],
        },
        {
          text: "Have you discovered any new uses for the herbs?",
          nextNodeId: "field-notes-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-herbalists-ledger",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Take care with what you gather.",
      choices: [],
    },

    "field-notes-request": {
      text:
        "Look at these pages. Three people brought me plants under the same name, and only two were " +
        "alike. Before I could do anything useful with them, I'd have to know what they actually were. " +
        "Bring me fifteen valerian, ten moonwort and twenty morel mushrooms. Herbs sometimes turn up " +
        "while foraging; morels grow in Eldermoor. No need to risk your skin searching for some " +
        "legendary cure.",
      choices: [
        {
          text: "I'll collect some ordinary specimens for your ledger.",
          nextNodeId: "field-notes-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-herbalists-ledger",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-herbalists-ledger" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "field-notes-agreed": {
      text:
        "Thank you. The work of recording them is not glamorous, but it is the part we cannot skip. " +
        "Existing specimens from your bank will be fine.",
      choices: [],
    },

    "field-notes-advice": {
      text:
        "Valerian, moonwort and morels: fifteen, ten and twenty respectively. The herbs may turn up " +
        "among other foraged finds, so don't assume you've done something wrong if you gather quite a " +
        "while without seeing one.",
      choices: [
        {
          text: "I've brought the specimens for your ledger.",
          nextNodeId: "field-notes-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-herbalists-ledger" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "field-notes-settled": {
      text:
        "Excellent. We can put a name beside a specimen rather than relying on someone's account of it." +
        " One day people may find more uses for these plants than we have now. If so, I hope these " +
        "notes save them a few foolish mistakes.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-herbalists-ledger" }],
    },

    "field-notes-afterwards": {
      text:
        "Not yet, but I know more about how to tell them apart. I would rather learn that carefully " +
        "than tell somebody a plant can do something it cannot.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
    ...unnaturalHungerDialogueNodes,
  },
} satisfies DialogueDefinition;
