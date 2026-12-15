import type { DialogueDefinition } from "@glodvaka/domain";

export const svanhildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "We did not settle here because the land was kind to us.",
      choices: [
        { text: "Why did people settle here?", nextNodeId: "conversation" },
        { text: "How do people live in Ashenfields?", nextNodeId: "community" },
        {
          text: "How is the storehouse holding up?",
          nextNodeId: "redfen-storehouse-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-place-to-remain",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the food and timber for Redfen.",
          nextNodeId: "redfen-storehouse-settled",
          requirements: [{ kind: "quest-ready", questId: "a-place-to-remain" }],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Some came for the minerals, some for shelter from troubles elsewhere. In time they built a " +
        "home in a place others thought impossible to inhabit.",
      choices: [
        { text: "Do you remember the first settlers?", nextNodeId: "settlers" },
        { text: "Was Ashenfields always like this?", nextNodeId: "burning" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    community: {
      text:
        "With careful preparation and a willingness to share. Redfen keeps supplies, Reykdal welcomes " +
        "weary travellers, and the craftspeople give us reasons to stay. No settlement here can afford " +
        "to think it needs nobody else.",
      choices: [
        { text: "Do you remember the first settlers?", nextNodeId: "settlers" },
        { text: "Was Ashenfields always like this?", nextNodeId: "burning" },
        {
          text: "What happens when one settlement runs short of supplies?",
          nextNodeId: "redfen-storehouse",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-place-to-remain",
              status: "not-started",
            },
          ],
        },
        {
          text: "Are the people here managing a little better?",
          nextNodeId: "redfen-storehouse-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-place-to-remain",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    settlers: {
      text:
        "Not the first, no. My grandfather remembered a handful of families who argued about whether to" +
        " stay through their first difficult season. By the time he told me the story, everyone claimed" +
        " their own family had been the one to insist on staying.",
      choices: [
        { text: "Was Ashenfields always like this?", nextNodeId: "burning" },
        {
          text: "What keeps people here through the difficult seasons?",
          nextNodeId: "redfen-storehouse",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-place-to-remain",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    burning: {
      text:
        "The oldest stories disagree. Some describe land that looked quite different; others speak as " +
        "though ash has always been here. Gerd collects remnants of the past, while Vigdis keeps the " +
        "stories that people still tell.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "May you find good company on the road.",
      choices: [],
    },

    "redfen-storehouse": {
      text:
        "We help one another if we can. Redfen's storehouse is supposed to take some of the worry out " +
        "of the next hard season, but our timber has been going faster than it arrives and the food " +
        "shelves are getting sparse. Nobody here can afford to be too proud to ask a neighbour for " +
        "help.",
      choices: [
        {
          text: "Could I bring something useful from the other regions?",
          nextNodeId: "redfen-storehouse-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "redfen-storehouse-request": {
      text:
        "Forty cooked beef and thirty oak planks would make a real difference to our stores. It is not " +
        "a glamorous request, but the people who will eat that food and repair their homes with those " +
        "boards will appreciate it. Existing banked supplies are welcome.",
      choices: [
        {
          text: "I'll see what I can spare for Redfen.",
          nextNodeId: "redfen-storehouse-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-place-to-remain",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "a-place-to-remain" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "redfen-storehouse-agreed": {
      text:
        "Thank you. A frontier settlement lives on a great many small kindnesses. Bring the supplies to" +
        " me when you can, and I'll make sure they reach the people who need them.",
      choices: [],
    },

    "redfen-storehouse-advice": {
      text:
        "We still need the forty cooked beef and thirty oak planks. We make do with what we have, but " +
        "it will be a relief to put something aside for the next difficult spell.",
      choices: [
        {
          text: "I've brought the food and timber for Redfen.",
          nextNodeId: "redfen-storehouse-settled",
          requirements: [{ kind: "quest-ready", questId: "a-place-to-remain" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "redfen-storehouse-settled": {
      text:
        "This will be enough to take some worry off people's shoulders. When my grandfather spoke of " +
        "the families who first stayed here, he never mentioned great deeds. He spoke of people sharing" +
        " what they had. You have done much the same today.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "a-place-to-remain" }],
    },

    "redfen-storehouse-afterwards": {
      text:
        "They are. One household can repair a damaged frame, and the storehouse has more food than " +
        "yesterday. In this part of the world, that is a good reason to be pleased.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
