import type { DialogueDefinition } from "@glodvaka/domain";

export const rurikDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Every old wall is a question somebody forgot to answer.",
      choices: [
        { text: "What are you investigating?", nextNodeId: "conversation" },
        { text: "How do you study a ruin?", nextNodeId: "records" },
        {
          text: "What part of Ketil's survey interests you most?",
          nextNodeId: "survey-marks-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "active",
            },
          ],
        },
        {
          text: "Ketil's account is clear, and I've dealt with the golems.",
          nextNodeId: "survey-marks-settled",
          requirements: [{ kind: "quest-ready", questId: "stones-that-speak" }],
        },
        {
          text: "Njal asked me to find this pendant in Broken Pick Mine.",
          nextNodeId: "surveyors-token-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "pendant",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "The stonework around the Forgotten Forge is unlike anything our smiths build today. I suspect " +
        "its builders understood techniques we have lost.",
      choices: [
        {
          text: "What is unusual about the Forgotten Forge?",
          nextNodeId: "forge",
        },
        { text: "Who built these places?", nextNodeId: "ancestors" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    records: {
      text:
        "I compare stones, inscriptions and the stories people tell about them. Ketil is better at " +
        "noticing the shape of a building; I am better at asking irritating questions about why it was " +
        "built that way.",
      choices: [
        {
          text: "What is unusual about the Forgotten Forge?",
          nextNodeId: "forge",
        },
        { text: "Who built these places?", nextNodeId: "ancestors" },
        {
          text: "Vidar found similar markings on burial stones and a runestone from the coast.",
          nextNodeId: "survey-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-tide",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "completed",
            },
          ],
        },
        {
          text: "Do you think we know who built Stonehall now?",
          nextNodeId: "survey-marks-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "Njal asked me to find this pendant in Broken Pick Mine.",
          nextNodeId: "surveyors-token-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "pendant",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    forge: {
      text:
        "Some of the old masonry seems intended to bear more heat than an ordinary hearth could " +
        "produce. That is an observation, not an explanation. I would like to know what they were " +
        "trying to make.",
      choices: [
        { text: "Who built these places?", nextNodeId: "ancestors" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    ancestors: {
      text:
        "Some claim our own ancestors did, others speak of people who disappeared long before our " +
        "settlements grew. Neither explanation tells me why such useful knowledge would be abandoned. " +
        "That is the question I keep returning to.",
      choices: [
        {
          text: "Could the markings on that pendant be related to older inscriptions?",
          nextNodeId: "survey-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-tide",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Look closely at what others overlook.",
      choices: [],
    },

    "survey-marks": {
      text:
        "I've compared Vidar's description with the notation on the miner's pendant. There is a " +
        "resemblance, but I need something more than two small fragments to argue from. Ketil has been " +
        "surveying Stonehall and has noticed similar strokes around its entrances.",
      choices: [
        {
          text: "Would Ketil let me see what he has found?",
          nextNodeId: "survey-marks-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "survey-marks-request": {
      text:
        "Ask him about the markings at Stonehall Ruins. Listen before you go looking for answers with a" +
        " weapon. Then deal with fifteen of the stone golems nearby, so he has a chance to continue his" +
        " survey. We must distinguish what the builders left from what we imagine they meant.",
      choices: [
        {
          text: "I'll speak to Ketil and make the survey safer.",
          nextNodeId: "survey-marks-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-tide",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-broken-pick",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "stones-that-speak" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "survey-marks-agreed": {
      text:
        "Thank you. Tell him I am particularly interested in where the marks appear, not merely what " +
        "shape they are. A mark above a doorway may tell us something different from a mark on a " +
        "gravestone.",
      choices: [],
    },

    "survey-marks-advice": {
      text:
        "The repeated strokes near the entrances. Ask him about them before clearing the stone golems. " +
        "Then return to me, and we'll compare his account with Vidar's.",
      choices: [
        {
          text: "Ketil's account is clear, and I've dealt with the golems.",
          nextNodeId: "survey-marks-settled",
          requirements: [{ kind: "quest-ready", questId: "stones-that-speak" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "survey-marks-settled": {
      text:
        "Around the entrances, you say? That is worth noting. The marks might concern the division " +
        "between two places rather than name their builders. Alva in Alvheim has drawings from " +
        "Eldermoor; she may be able to tell us if the same pattern occurs there. I would like to hear " +
        "her view.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "stones-that-speak" }],
    },

    "survey-marks-afterwards": {
      text:
        "No. We know a little more about where they put their marks. That is a useful observation, not " +
        "an answer to every question about the people who put them there.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "surveyors-token-discussion": {
      text:
        "Let me look. The brass is dented, but the strokes are still clear. This isn't an ornament " +
        "somebody would have chosen for its beauty. May I keep it to compare with the old survey " +
        "records?",
      choices: [
        {
          text: "Yes. Njal wanted to know what the marks meant.",
          nextNodeId: "surveyors-token-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-broken-pick",
              objectiveId: "pendant",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beneath-the-broken-pick",
              objectiveId: "pendant",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "surveyors-token-heard": {
      text:
        "It is a miner's token, but the scored marks are not his initials. They resemble an old " +
        "surveyor's notation. Tell Njal I intend to examine the passage with Ketil when it is safe. I " +
        "cannot promise him what we will find, but we have something firmer than a memory to work from " +
        "now.",
      choices: [{ text: "I'll take him that news.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
