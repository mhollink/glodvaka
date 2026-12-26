import type { DialogueDefinition } from "@glodvaka/domain";
import { theKilnNeverSleeps } from "../../../quests/other/the-kiln-never-sleeps";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const dagnaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Fire rewards patience more often than force.",
      choices: [
        { text: "What do you do here?", nextNodeId: "conversation" },
        {
          text: "Is there still enough coal for the kiln?",
          nextNodeId: "cold-kiln-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-kiln-never-sleeps",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the sixty coal you needed.",
          nextNodeId: "cold-kiln-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-kiln-never-sleeps" },
          ],
        },
        {
          text: "Do you need help keeping the kiln burning?",
          nextNodeId: "cold-kiln-request",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "the-kiln-never-sleeps",
              status: "not-started",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "I tend the kiln and teach the younger workers how to judge its heat. A steady fire is a skill," +
        " not an accident.",
      choices: [
        {
          text: "What happens when the kiln runs out of fuel?",
          nextNodeId: "cold-kiln-request",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-kiln-never-sleeps",
              status: "not-started",
            },
          ],
        },
        {
          text: "Is the kiln keeping busy again?",
          nextNodeId: "cold-kiln-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-kiln-never-sleeps",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep warm, traveller.",
      choices: [],
    },

    "cold-kiln-request": {
      text:
        "Everyone notices when the forge goes quiet, but nobody thinks to thank the people who keep it " +
        "hot. I have enough coal to finish this firing, and precious little for the next. If you have " +
        "sixty pieces to spare, I'll pay you for them. Blackstone Colliery is where I usually send " +
        "people; any you have banked will do.",
      choices: [
        {
          text: "I'll bring fuel for the next firing.",
          nextNodeId: "cold-kiln-agreed",
          requirements: questStartRequirements(theKilnNeverSleeps),
          effects: [{ kind: "start-quest", questId: "the-kiln-never-sleeps" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "cold-kiln-agreed": {
      text:
        "Much appreciated. The kiln doesn't need pretty coal, only enough of it. I can arrange for the " +
        "supplies to come from your bank.",
      choices: [],
    },

    "cold-kiln-advice": {
      text:
        "Enough for now, not enough for tomorrow's work. Sixty pieces will give me a little breathing " +
        "room.",
      choices: [
        {
          text: "I've brought the sixty coal you needed.",
          nextNodeId: "cold-kiln-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-kiln-never-sleeps" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "cold-kiln-settled": {
      text:
        "Ah, a sound load. That will keep us busy for a while. Next time you see a fine sword, remember" +
        " there was probably someone standing in a cloud of coal dust long before the smith began.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-kiln-never-sleeps" }],
    },

    "cold-kiln-afterwards": {
      text:
        "As busy as ever. Now that we have fuel, people have found a dozen other reasons to be " +
        "impatient with me. I take that as a good sign.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
