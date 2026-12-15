import type { DialogueDefinition } from "@glodvaka/domain";

export const idunDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Not everything worth remembering was written down.",
      choices: [
        { text: "What are the old ways?", nextNodeId: "conversation" },
        {
          text: "Why preserve customs whose meaning is lost?",
          nextNodeId: "traditions",
        },
        {
          text: "What did you want me to ask Soren?",
          nextNodeId: "shared-offering-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "an-offering-remembered",
              status: "active",
            },
          ],
        },
        {
          text: "I've spoken to Soren and brought the food.",
          nextNodeId: "shared-offering-settled",
          requirements: [
            { kind: "quest-ready", questId: "an-offering-remembered" },
          ],
        },
        {
          text: "Alva asked whether your stories mention marks around entrances.",
          nextNodeId: "promise-between-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "tradition",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Offerings, stories and promises passed from one generation to the next. Some customs outlived " +
        "their meaning; others may still matter more than we know.",
      choices: [
        {
          text: "Are offerings meant to earn the gods' favour?",
          nextNodeId: "offerings",
        },
        { text: "Do the scholars agree with you?", nextNodeId: "records" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    traditions: {
      text:
        "Because they tell us how people once understood their responsibilities. I would not keep a " +
        "custom merely because it is old, but I would not discard one before asking what it meant to " +
        "those who practised it.",
      choices: [
        {
          text: "Are offerings meant to earn the gods' favour?",
          nextNodeId: "offerings",
        },
        { text: "Do the scholars agree with you?", nextNodeId: "records" },
        {
          text: "Are there any of the old customs I could take part in?",
          nextNodeId: "shared-offering",
          requirements: [
            {
              kind: "quest-status",
              questId: "an-offering-remembered",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    offerings: {
      text:
        "Some people believe so. My grandmother thought they were a way of remembering that what we " +
        "receive is not ours alone. I suspect she would have had little patience for someone treating " +
        "an altar like a merchant's stall.",
      choices: [
        { text: "Do the scholars agree with you?", nextNodeId: "records" },
        {
          text: "If an offering isn't a bargain, why leave one?",
          nextNodeId: "shared-offering",
          requirements: [
            {
              kind: "quest-status",
              questId: "an-offering-remembered",
              status: "not-started",
            },
          ],
        },
        {
          text: "Do you think we honoured the old ways properly?",
          nextNodeId: "shared-offering-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "an-offering-remembered",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    records: {
      text:
        "Alva prefers inscriptions she can compare; I prefer stories that have survived in people's " +
        "memories. We often disagree about what counts as evidence, but I am grateful that she takes " +
        "the time to listen.",
      choices: [
        {
          text: "Alva asked whether your stories mention marks around entrances.",
          nextNodeId: "promise-between-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "tradition",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Remember the kindnesses you have received.",
      choices: [],
    },

    "shared-offering": {
      text:
        "Because there is value in remembering what we have received. My grandmother left food even " +
        "when she could scarcely afford to spare it. Soren remembers a time when the old customs were " +
        "practised somewhat differently. I would like to know what he recalls before I tell another " +
        "person what the custom means.",
      choices: [
        {
          text: "Could I speak to Soren about it?",
          nextNodeId: "shared-offering-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "shared-offering-request": {
      text:
        "Please do. Find him in Elderwild and ask about the old offerings. Then bring forty loaves of " +
        "bread and twenty chanterelles here to Yggard, for the people passing through. There is no " +
        "promise of divine favour in it. The living will have something to eat, and we'll have " +
        "remembered those who came before us.",
      choices: [
        {
          text: "That seems like a kindness worth doing.",
          nextNodeId: "shared-offering-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "an-offering-remembered",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "an-offering-remembered" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "shared-offering-agreed": {
      text:
        "Thank you. Listen to Soren first. He does not always answer a question in the way the person " +
        "asking it expects, but what he says is worth considering.",
      choices: [],
    },

    "shared-offering-advice": {
      text:
        "Ask him how people used to leave food, and why. After you've heard him out, bring the bread " +
        "and chanterelles. Forty loaves and twenty mushrooms will make a useful offering for the " +
        "travellers.",
      choices: [
        {
          text: "I've spoken to Soren and brought the food.",
          nextNodeId: "shared-offering-settled",
          requirements: [
            { kind: "quest-ready", questId: "an-offering-remembered" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "shared-offering-settled": {
      text:
        "So the food was for anyone who happened along. I think my grandmother would have understood " +
        "that. Let us do the same, then. Thank you for remembering that an old custom can be a kindness" +
        " without needing to be a bargain.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "an-offering-remembered" }],
    },

    "shared-offering-afterwards": {
      text:
        "We fed people and remembered the ones who taught us to do so. I would be reluctant to call " +
        "that a failure simply because no great sign appeared in the sky.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "promise-between-discussion": {
      text:
        "Alva, always looking for the right line in a drawing. My grandmother spoke of boundaries, " +
        "though I cannot tell you whether her words referred to the same marks. Would you hear the " +
        "story as I heard it?",
      choices: [
        {
          text: "Please. I promised not to put our interpretation into your account.",
          nextNodeId: "promise-between-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "tradition",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "a-language-of-stone",
              objectiveId: "tradition",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "promise-between-heard": {
      text:
        "She said a promise kept two things apart. She never named the two things. A doorway, two " +
        "villages, the living and the dead; any of those could be what the later storytellers " +
        "understood. Tell Alva those are possibilities, not words I remember from the story itself.",
      choices: [
        {
          text: "I'll pass on the story as you heard it.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
