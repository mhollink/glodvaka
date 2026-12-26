import type { DialogueDefinition } from "@glodvaka/domain";
import { aKnotAcrossTheSea } from "../../../quests/other/a-knot-across-the-sea";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const bergitDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A fine catch is only fine until it sits too long in the sun.",
      choices: [
        { text: "Where do you get your fish?", nextNodeId: "conversation" },
        {
          text: "Which fish did you want for Roald?",
          nextNodeId: "coastal-catch-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-knot-across-the-sea",
              status: "active",
            },
          ],
        },
        {
          text: "I've made both catches and brought the fish you asked for.",
          nextNodeId: "coastal-catch-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-knot-across-the-sea" },
          ],
        },
        {
          text: "Could you teach me about coastal fishing?",
          nextNodeId: "coastal-catch",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-knot-across-the-sea",
              status: "not-started",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "From the coastal waters and the rivers inland. Roald preserves the fish that are destined for " +
        "longer journeys.",
      choices: [
        {
          text: "Leif taught me to fish in the river. Is the sea so different?",
          nextNodeId: "coastal-catch",
          requirements: questStartRequirements(aKnotAcrossTheSea),
        },
        {
          text: "I'm getting used to fishing by the sea.",
          nextNodeId: "coastal-catch-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-knot-across-the-sea",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep your catch out of the sun.",
      choices: [],
    },

    "coastal-catch": {
      text:
        "Leif, is it? He can tell you how to read a river better than most. But salt water is another " +
        "matter. The shoals move with the tides, and a good catch must be used or preserved before the " +
        "sun gets to it.",
      choices: [
        {
          text: "What should I try catching here?",
          nextNodeId: "coastal-catch-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "coastal-catch-request": {
      text:
        "Go to Greywater Coast and catch thirty herring and twenty cod. When you have made both " +
        "catches, bring me ten raw fish of each kind; I can put them to use with Roald. Keep the rest " +
        "for your own meals. You'll find that reading the sea takes a different sort of patience.",
      choices: [
        {
          text: "I'll try my hand at coastal fishing.",
          nextNodeId: "coastal-catch-agreed",
          requirements: questStartRequirements(aKnotAcrossTheSea),
          effects: [{ kind: "start-quest", questId: "a-knot-across-the-sea" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "coastal-catch-agreed": {
      text:
        "Mind the tide and don't forget that cod asks more experience than herring. Start with what you" +
        " can catch and work your way up. Roald will be pleased to have some fresh fish for the " +
        "smokehouse.",
      choices: [],
    },

    "coastal-catch-advice": {
      text:
        "First make the catches yourself at Greywater Coast: thirty herring and twenty cod. Once that's" +
        " done, ten raw herring and ten raw cod are enough for me.",
      choices: [
        {
          text: "I've made both catches and brought the fish you asked for.",
          nextNodeId: "coastal-catch-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-knot-across-the-sea" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "coastal-catch-settled": {
      text:
        "Fine fish. The river taught you patience, and the coast has taught you another way of using " +
        "it. Tell Leif, if you ever go back, that his student has learned to fish in salt water without" +
        " needing a riverbank beneath their feet.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "a-knot-across-the-sea" }],
    },

    "coastal-catch-afterwards": {
      text:
        "Good. Just don't forget that a river and the sea each have their moods. Anyone who thinks " +
        "they've mastered the water is usually about to be reminded otherwise.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
