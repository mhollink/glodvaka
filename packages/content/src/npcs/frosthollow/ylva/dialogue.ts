import type { DialogueDefinition } from "@glodvaka/domain";

export const ylvaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Come closer to the hearth. There is no prize for shivering in silence.",
      choices: [
        { text: "Who comes here?", nextNodeId: "conversation" },
        { text: "Why keep the hearth burning?", nextNodeId: "hearth" },
        {
          text: "How is the pantry holding up?",
          nextNodeId: "miners-supper-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-hearth-against-the-cold",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the berries and the cooked meat.",
          nextNodeId: "miners-supper-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-hearth-against-the-cold" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Miners, hunters and people who have lost their way. Even Halgrim leaves his forge now and then" +
        " to share a meal.",
      choices: [
        { text: "What do the miners talk about?", nextNodeId: "miners" },
        { text: "What do you eat in the north?", nextNodeId: "food" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    hearth: {
      text:
        "A stranger can arrive at any hour, and in Frosthollow it is a poor time to discover that " +
        "nobody has kept a fire. My mother used to say that hospitality begins before a guest knocks.",
      choices: [
        { text: "What do the miners talk about?", nextNodeId: "miners" },
        { text: "What do you eat in the north?", nextNodeId: "food" },
        {
          text: "Is there anything I could bring to the hearth?",
          nextNodeId: "miners-supper",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-hearth-against-the-cold",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    miners: {
      text:
        "Mostly who found the better seam and who has the worse foreman. Occasionally one of them falls" +
        " quiet and tells us about a friend who never came home. Those are the evenings I remember.",
      choices: [
        { text: "What do you eat in the north?", nextNodeId: "food" },
        {
          text: "Do the miners have enough to eat?",
          nextNodeId: "miners-supper",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-hearth-against-the-cold",
              status: "not-started",
            },
          ],
        },
        {
          text: "Did the miners enjoy their meal?",
          nextNodeId: "miners-supper-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-hearth-against-the-cold",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    food: {
      text:
        "Whatever keeps us going and can be spared. The fish smokers in Skeldvik do fine work, and the " +
        "hunters bring what they find. A hot meal tastes particularly good when you have been dreaming " +
        "of it for half a day.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "There is a place by the fire if you need it.",
      choices: [],
    },

    "miners-supper": {
      text:
        "They come in with fingers too cold to untie their own packs. A hot meal works wonders, but the" +
        " pantry doesn't fill itself. I can make the bread stretch only so far, and the next group will" +
        " be back before long.",
      choices: [
        {
          text: "What would make a good supper for them?",
          nextNodeId: "miners-supper-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "miners-supper-request": {
      text:
        "Thirty cloudberries and twenty pieces of cooked bear meat would be a welcome addition. The " +
        "berries grow in Rimewood, and bear meat needs a hearth. If you have those supplies already, " +
        "I'll gladly take them from your bank. It is the meal that matters, not how you came by it.",
      choices: [
        {
          text: "I'll see what I can bring.",
          nextNodeId: "miners-supper-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-hearth-against-the-cold",
              status: "not-started",
            },
          ],
          effects: [
            { kind: "start-quest", questId: "a-hearth-against-the-cold" },
          ],
        },
        { text: "I have little to spare just now.", nextNodeId: "farewell" },
      ],
    },

    "miners-supper-agreed": {
      text:
        "Bless you. Mind the wolves if you go gathering; I'd rather feed one hungry traveller than lose" +
        " one trying to feed twenty.",
      choices: [],
    },

    "miners-supper-advice": {
      text:
        "We still need the cloudberries and cooked bear meat. You needn't carry them all the way to my " +
        "door if they are safely in the bank.",
      choices: [
        {
          text: "I've brought the berries and the cooked meat.",
          nextNodeId: "miners-supper-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-hearth-against-the-cold" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "miners-supper-settled": {
      text:
        "Come in, then, before the cold follows you through the door. There'll be enough to put a " +
        "proper meal in front of those miners tonight. Thank you. It does a person good to know " +
        "somebody thought of them while they were out working.",
      choices: [],
      onEnter: [
        { kind: "complete-quest", questId: "a-hearth-against-the-cold" },
      ],
    },

    "miners-supper-afterwards": {
      text:
        "One asked if I'd put aside seconds. Another was asleep before he'd finished his first bowl. I " +
        "take both as compliments.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
