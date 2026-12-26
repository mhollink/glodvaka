import type { DialogueDefinition } from "@glodvaka/domain";
import { unnaturalHungerDialogueNodes } from "./an-unnatural-hunger";

export const alvaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A familiar mark in an unfamiliar place is always worth a second look.",
      choices: [
        { text: "What are you studying?", nextNodeId: "conversation" },
        { text: "How do you compare the markings?", nextNodeId: "research" },
        {
          text: "I'd like to discuss the corruption of the woodland.",
          nextNodeId: "corruption-business",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-roots",
              status: "active",
            },
          ],
        },
        {
          text: "About the corruption in Eldermoor...",
          nextNodeId: "corruption-business",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-roots",
              status: "completed",
            },
          ],
        },
        {
          text: "What did you need to compare the marks?",
          nextNodeId: "boundary-marks-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "active",
            },
          ],
        },
        {
          text: "I've compared the fragments with you and heard Idun's account.",
          nextNodeId: "boundary-marks-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-language-of-stone" },
          ],
        },
        {
          text: "I've brought the twelve fragments for your comparison.",
          nextNodeId: "fragment-comparison-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "fragments",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Rannveig in Muspelgard has described marks strikingly similar to those found here. Vidar in " +
        "Goldvale may have another piece of the puzzle.",
      choices: [
        { text: "What has Rannveig found?", nextNodeId: "letters" },
        { text: "Could the marks be magical?", nextNodeId: "magic" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    research: {
      text:
        "I draw them as faithfully as I can, including the places where they are damaged. A missing " +
        "line may matter as much as a clear one. Then I compare drawings from different places without " +
        "assuming the marks have the same meaning.",
      choices: [
        { text: "What has Rannveig found?", nextNodeId: "letters" },
        { text: "Could the marks be magical?", nextNodeId: "magic" },
        {
          text: "Could you compare Vidar's and Rurik's findings with yours?",
          nextNodeId: "boundary-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "I've brought the twelve fragments for your comparison.",
          nextNodeId: "fragment-comparison-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "fragments",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    letters: {
      text:
        "She describes recurring forms near old stonework in Ashenfields. We agree that some resemble " +
        "the forms in Eldermoor, but that is as far as our agreement goes. I would rather leave a " +
        "question open than settle it with a guess.",
      choices: [
        { text: "Could the marks be magical?", nextNodeId: "magic" },
        {
          text: "Rurik found mirrored strokes near the Stonehall entrances.",
          nextNodeId: "boundary-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "Could the boundary marks have been a kind of magic?",
          nextNodeId: "boundary-marks-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    magic: {
      text:
        "Perhaps, but the word magic can conceal a great deal of ignorance. A mark might be a record, a" +
        " warning or part of something we no longer understand. Vidar would tell you much the same " +
        "thing.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Keep your questions, even when answers are scarce.",
      choices: [],
    },

    "boundary-marks": {
      text:
        "The entrances, you say? That is more useful than merely knowing the same mark appears " +
        "elsewhere. Look at these drawings. Some strokes here resemble Vidar's descriptions, yet the " +
        "places they were found are quite different. I need more examples, and a view that isn't " +
        "limited to the scholars who draw them.",
      choices: [
        {
          text: "What would help you make the comparison?",
          nextNodeId: "boundary-marks-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "boundary-marks-questions": {
      text:
        "Then we record the contradiction. A scholar who only keeps accounts that agree with her " +
        "favourite explanation is not studying the past; she is writing a new one.",
      choices: [
        {
          text: "Then let's begin with the fragments.",
          nextNodeId: "boundary-marks-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "boundary-marks-request": {
      text:
        "Bring me twelve ordinary rune fragments, then speak to Idun at Yggard about the boundary marks" +
        " in her stories. Let me finish comparing the pieces before you ask her. I don't want to put " +
        "our interpretation into her mouth and mistake the resulting agreement for evidence.",
      choices: [
        {
          text: "I'll bring you the fragments first.",
          nextNodeId: "boundary-marks-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "What if Idun's story contradicts your drawings?",
          nextNodeId: "boundary-marks-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "boundary-marks-agreed": {
      text:
        "Good. We will lay them out together and record what repeats. Then we can ask Idun what she " +
        "remembers without insisting her stories agree with our drawings.",
      choices: [
        {
          text: "I've brought the twelve fragments for your comparison.",
          nextNodeId: "fragment-comparison-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "fragments",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "start-quest", questId: "a-language-of-stone" }],
    },

    "boundary-marks-advice": {
      text:
        "Twelve fragments first. Once I've examined them, ask Idun in Yggard about the boundary marks. " +
        "We are collecting different kinds of evidence, not voting on the meaning of a rune.",
      choices: [
        {
          text: "I've brought the twelve fragments for your comparison.",
          nextNodeId: "fragment-comparison-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "fragments",
            },
          ],
        },
        {
          text: "Which pieces should I bring you?",
          nextNodeId: "boundary-marks-fragments-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "a-language-of-stone",
              stageId: "fragments",
            },
          ],
        },
        {
          text: "Where should I take the comparison next?",
          nextNodeId: "boundary-marks-tradition-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "a-language-of-stone",
              stageId: "tradition",
            },
          ],
        },
        {
          text: "I've compared the fragments with you and heard Idun's account.",
          nextNodeId: "boundary-marks-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-language-of-stone" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "boundary-marks-settled": {
      text:
        "A promise that keeps two things apart. That is a possibility worth writing beside the " +
        "drawings, but not a translation. Rannveig in Muspelgard may recognise something similar among " +
        "the marks in Ashenfields. We have learned which questions to ask, even if we haven't learned " +
        "how to answer them.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "a-language-of-stone" }],
    },

    "boundary-marks-afterwards": {
      text:
        "They might have been. They might also have been instructions, or reminders of obligations. " +
        "Until we know what the marks were meant to do, magic is a label, not an explanation.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "fragment-comparison-discussion": {
      text:
        "Good. Lay them out with the drawings, if you will. A few have enough of a line left to be " +
        "useful. I'd like to keep these pieces together while I compare them; is that all right?",
      choices: [
        {
          text: "Yes, keep the fragments. Do you recognise anything?",
          nextNodeId: "fragment-comparison-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "a-language-of-stone",
              objectiveId: "fragments",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "a-language-of-stone",
              objectiveId: "fragments",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "fragment-comparison-heard": {
      text:
        "These strokes repeat, but that tells us little about their purpose. Notice where a line ends, " +
        "not just where it begins. Ask Idun in Yggard what her stories remember about boundaries; don't" +
        " tell her what we think the marks mean before she has a chance to tell you herself.",
      choices: [
        {
          text: "What should I do next?",
          nextNodeId: "boundary-marks-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "active",
            },
          ],
        },
        {
          text: "I'll listen to her account before offering ours.",
          nextNodeId: "farewell",
        },
      ],
    },

    "boundary-marks-fragments-guidance": {
      text:
        "Twelve ordinary rune fragments will do. Bring them here and let me compare them with the " +
        "drawings.",
      choices: [
        { text: "I understand.", nextNodeId: "boundary-marks-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "boundary-marks-tradition-guidance": {
      text: "Idun in Yggard. Ask about the boundary marks, without putting our theories into her account.",
      choices: [
        { text: "I understand.", nextNodeId: "boundary-marks-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
    ...unnaturalHungerDialogueNodes,
  },
} satisfies DialogueDefinition;
