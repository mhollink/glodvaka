import type { DialogueDefinition } from "@glodvaka/domain";

export const sunnivaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Life finds a foothold in places that look entirely inhospitable.",
      choices: [
        {
          text: "What are you studying?",
          nextNodeId: "conversation",
        },
        {
          text: "Signy asked me about the ashcap mushrooms.",
          nextNodeId: "ashcap-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-meal-from-the-ash",
              objectiveId: "consult",
            },
          ],
        },
        {
          text: "Where should I look for the ashcaps?",
          nextNodeId: "ashcap-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "a-meal-from-the-ash",
              stageId: "ashcap",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },
    conversation: {
      text: "The growths that survive among the cinders. Hervor knows where to look for them, and I try to understand why they grow there.",
      choices: [],
    },
    "ashcap-discussion": {
      text:
        "Ashcaps grow here among the cinders, where most plants struggle. Their unusual colour " +
        "puts some people off, but Hervor and Signy know how to prepare them. They are a fine " +
        "ingredient for the local hunter stew.",
      choices: [
        { text: "How many will I need?", nextNodeId: "ashcap-harvest" },
        {
          text: "How do they survive among the ash?",
          nextNodeId: "ashcap-research",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "ashcap-research": {
      text:
        "They thrive in the sheltered hollows despite the heat and ash around them. Their " +
        "presence is a reminder that life finds many ways to endure. Gather only the ashcaps " +
        "that the local cooks recognise.",
      choices: [
        {
          text: "I'll gather some for Signy's hearth.",
          nextNodeId: "ashcap-harvest",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "ashcap-harvest": {
      text:
        "Twenty ashcaps will provide enough for ten stews. Signy uses two mushrooms per dish, " +
        "together with cooked bear meat and bread. You can find the ashcaps right here at " +
        "Cinderbloom Hollow.",
      choices: [
        {
          text: "I'll collect the ashcaps here.",
          nextNodeId: "ashcap-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-meal-from-the-ash",
              objectiveId: "consult",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "a-meal-from-the-ash",
              objectiveId: "consult",
            },
          ],
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "ashcap-heard": {
      text:
        "Good gathering. When you've recovered twenty mushrooms, prepare the ten stews at a " +
        "hearth. Signy will be pleased to share them with the travellers.",
      choices: [
        {
          text: "I'll return to Reykdal when the meals are ready.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "ashcap-guidance": {
      text:
        "Look for the ashcaps here in Cinderbloom Hollow. Twenty mushrooms, cooked bear meat " +
        "and bread will be enough for the ten stews.",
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
