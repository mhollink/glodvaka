import type { DialogueDefinition } from "@glodvaka/domain";
import { borrowedByTheTide } from "../../../quests/other/borrowed-by-the-tide";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const sivDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "People lose the strangest things at sea.",
      choices: [
        {
          text: "What have you found?",
          nextNodeId: "conversation",
        },
        {
          text: "Have you found anything unusual on the shore lately?",
          nextNodeId: "locket-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "borrowed-by-the-tide",
              status: "not-started",
            },
          ],
        },
        {
          text: "About that lost locket...",
          nextNodeId: "locket-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "borrowed-by-the-tide",
              status: "active",
            },
          ],
        },
        {
          text: "I found a locket among the crabs.",
          nextNodeId: "locket-examine",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "borrowed-by-the-tide",
              objectiveId: "identify",
            },
            {
              kind: "has-items",
              items: [{ itemId: "salt-worn-locket", quantity: 1 }],
            },
          ],
        },
        {
          text: "I've returned the locket to Ingrid.",
          nextNodeId: "locket-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "borrowed-by-the-tide",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },
    conversation: {
      text: "Broken fittings, bits of worked stone and the occasional object I cannot recognise. Runa is always interested in the unusual pieces.",
      choices: [],
    },
    "locket-offer": {
      text:
        "A necklace chain washed ashore this morning. It was still attached to a little locket, " +
        "but before I could reach it a giant crab dragged it beneath the rocks. It might mean " +
        "something to somebody.",
      choices: [
        { text: "I'll help you recover it.", nextNodeId: "locket-request" },
        { text: "Why would it matter?", nextNodeId: "locket-reason" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "locket-reason": {
      text:
        "Not everything of value is worth a great deal of coin. Whoever lost it might have been " +
        "looking for it for years. I'd like to see it returned if we can.",
      choices: [
        { text: "Let's find it.", nextNodeId: "locket-request" },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "locket-request": {
      text:
        "The crabs have taken over the pools. Deal with twenty-five giant crabs here at " +
        "Saltwind Cove and watch for that locket. If one of them has carried it away, you may " +
        "need to keep looking after the paths are clear.",
      choices: [
        {
          text: "I'll search among the rocks.",
          nextNodeId: "locket-started",
          requirements: questStartRequirements(borrowedByTheTide),
          effects: [{ kind: "start-quest", questId: "borrowed-by-the-tide" }],
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "locket-started": {
      text:
        "Mind the claws, and don't let the tide catch you among the rocks. Bring the locket " +
        "here if you find it; I'll see whether I recognise the engraving.",
      choices: [
        { text: "I'll keep a lookout.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "locket-progress": {
      text:
        "Clear twenty-five of the crabs and look for the Salt-worn Locket. It was small, with a " +
        "broken clasp. If you've finished the hunt but haven't found it, continue looking among " +
        "the crabs.",
      choices: [
        {
          text: "I've recovered a locket.",
          nextNodeId: "locket-examine",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "borrowed-by-the-tide",
              objectiveId: "identify",
            },
            {
              kind: "has-items",
              items: [{ itemId: "salt-worn-locket", quantity: 1 }],
            },
          ],
        },
        {
          text: "Who should receive the locket?",
          nextNodeId: "locket-owner",
          requirements: [
            {
              kind: "quest-stage",
              questId: "borrowed-by-the-tide",
              stageId: "return",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "locket-examine": {
      text:
        "Let me see. Two intertwined waves, and that crooked little clasp. I recognise it! " +
        "Ingrid at the inn in Northport used to wear this. Her necklace must have been lost " +
        "somewhere along the shore.",
      choices: [
        {
          text: "I'll take the locket to Ingrid myself.",
          nextNodeId: "locket-owner",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "borrowed-by-the-tide",
              objectiveId: "identify",
            },
            {
              kind: "has-items",
              items: [{ itemId: "salt-worn-locket", quantity: 1 }],
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "borrowed-by-the-tide",
              objectiveId: "identify",
            },
          ],
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "locket-owner": {
      text:
        "Find Ingrid at the inn in Northport. Take the locket to her; don't concern yourself " +
        "with mending the clasp. I think she'll simply be glad to have it back.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll bring it to her.", nextNodeId: "farewell" },
      ],
    },
    "locket-after": {
      text:
        "You did a good thing. The sea keeps enough memories without taking the little things " +
        "people use to hold on to them.",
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
