import type { DialogueDefinition } from "@glodvaka/domain";

export const arnulfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Everything has a price, though not everything is worth paying for.",
      choices: [
        { text: "Do you know any inland traders?", nextNodeId: "conversation" },
        {
          text: "What makes Ravnvik a good place for trade?",
          nextNodeId: "market",
        },
        {
          text: "Is the inland cargo still needed?",
          nextNodeId: "inland-shipment-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-price-of-a-passage",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the planks and ingots for your shipment.",
          nextNodeId: "inland-shipment-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-price-of-a-passage" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Haldor has a good eye for useful gear. He knows what travellers actually need, rather than " +
        "what merchants wish they would buy.",
      choices: [
        {
          text: "How do you judge what something is worth?",
          nextNodeId: "value",
        },
        { text: "How did you meet Haldor?", nextNodeId: "haldor" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    market: {
      text:
        "People arrive from different settlements with different needs. Alfhild is particularly good at" +
        " remembering who came looking for what. I would lose half my customers if she did not remind " +
        "me to listen before speaking.",
      choices: [
        {
          text: "How do you judge what something is worth?",
          nextNodeId: "value",
        },
        { text: "How did you meet Haldor?", nextNodeId: "haldor" },
        {
          text: "What sort of cargo is in demand at the moment?",
          nextNodeId: "inland-shipment",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-price-of-a-passage",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    value: {
      text:
        "A good price depends on more than rarity. Food is worth a great deal to someone far from home," +
        " and a fine blade is less useful if its owner cannot wield it. Ask what problem a purchase " +
        "solves.",
      choices: [
        { text: "How did you meet Haldor?", nextNodeId: "haldor" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    haldor: {
      text:
        "He bought supplies from me and returned with a list of everything I could have packed better. " +
        "I expected never to see him again. Instead he became one of the few travellers whose judgement" +
        " I trust.",
      choices: [
        {
          text: "Could you use another supplier from inland?",
          nextNodeId: "inland-shipment",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-price-of-a-passage",
              status: "not-started",
            },
          ],
        },
        {
          text: "How did the inland goods sell?",
          nextNodeId: "inland-shipment-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-price-of-a-passage",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "May your purchases prove useful.",
      choices: [],
    },

    "inland-shipment": {
      text:
        "Haldor has a good eye for timber and metal. The trouble with a good supplier is that everyone " +
        "wants his goods at once. I have a shipment to fill, and I'd rather pay a reliable traveller " +
        "than take the first poorly made boards someone brings to the market.",
      choices: [
        {
          text: "What do you need for the shipment?",
          nextNodeId: "inland-shipment-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "inland-shipment-request": {
      text:
        "Twenty oak planks and twenty iron ingots, delivered here to Ravnvik. The source doesn't " +
        "concern me as long as they're sound goods. If you already have them in the bank, all the " +
        "better. I'll pay for the shipment when you bring it in.",
      choices: [
        {
          text: "I'll put together the cargo.",
          nextNodeId: "inland-shipment-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-price-of-a-passage",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-price-of-a-passage" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "inland-shipment-agreed": {
      text:
        "Excellent. Remember that a load of goods does not have to ride on your shoulders when the bank" +
        " can hold it for you. I'll leave room in the next shipment.",
      choices: [],
    },

    "inland-shipment-advice": {
      text:
        "Yes. Twenty oak planks and twenty iron ingots. If Haldor taught you anything about packing, I " +
        "hope it was to use the bank rather than carry a workshop on your back.",
      choices: [
        {
          text: "I've brought the planks and ingots for your shipment.",
          nextNodeId: "inland-shipment-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-price-of-a-passage" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "inland-shipment-settled": {
      text:
        "Sound goods, and no excuses about the weather. I like that in a supplier. Haldor would " +
        "approve. Here's your payment; may it prove as useful to you as the cargo will to me.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-price-of-a-passage" }],
    },

    "inland-shipment-afterwards": {
      text:
        "Well enough that I am glad I didn't settle for cheaper work. A merchant learns that buying " +
        "something twice costs more than paying a fair price once.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
