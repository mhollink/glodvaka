import type { DialogueDefinition } from "@glodvaka/domain";

export const sorenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You have come a long way to find an old man and a few trees.",
      choices: [
        { text: "Have you lived here long?", nextNodeId: "conversation" },
        { text: "Why live so far from a settlement?", nextNodeId: "hermit" },
        {
          text: "What should I observe at the circle?",
          nextNodeId: "forgotten-circle-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-circle-unbroken",
              status: "active",
            },
          ],
        },
        {
          text: "I've faced the treants and rune guardians.",
          nextNodeId: "forgotten-circle-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-circle-unbroken" },
          ],
        },
        {
          text: "Idun wondered what you remember about the old offerings.",
          nextNodeId: "food-before-words-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "an-offering-remembered",
              objectiveId: "memory",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Long enough to remember paths that no longer exist. People speak as though Eldermoor has " +
        "always looked this way. The forest remembers otherwise.",
      choices: [
        { text: "What happened to the old paths?", nextNodeId: "paths" },
        { text: "Do people ever visit you?", nextNodeId: "visitors" },
        {
          text: "Idun wondered what you remember about the old offerings.",
          nextNodeId: "food-before-words-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "an-offering-remembered",
              objectiveId: "memory",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    hermit: {
      text:
        "People ask the same questions in villages that they ask in forests, but in villages they " +
        "expect quicker answers. Here I can watch a tree change through the seasons without anybody " +
        "insisting it explain itself.",
      choices: [
        { text: "What happened to the old paths?", nextNodeId: "paths" },
        { text: "Do people ever visit you?", nextNodeId: "visitors" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    paths: {
      text:
        "Some became overgrown when people stopped walking them. Others seem to lead somewhere quite " +
        "different from the places the old tales describe. Memory is an unreliable map, even for those " +
        "of us who have carried it a long time.",
      choices: [
        { text: "Do people ever visit you?", nextNodeId: "visitors" },
        {
          text: "Could the old paths have led to the Forgotten Circle?",
          nextNodeId: "forgotten-circle",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-circle-unbroken",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "completed",
            },
          ],
        },
        {
          text: "Did you know what I would find at the circle?",
          nextNodeId: "forgotten-circle-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-circle-unbroken",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    visitors: {
      text:
        "Liv comes by when she is concerned about the woods. Sometimes a scholar arrives with a " +
        "fragment of stone and asks me to recognise it. They are disappointed when I tell them that " +
        "recognising a thing is not the same as understanding it.",
      choices: [
        {
          text: "Liv and Alva have both told me things about the forest. What do you make of them?",
          nextNodeId: "forgotten-circle",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-circle-unbroken",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "completed",
            },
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

    farewell: {
      text: "Go well. The trees will be here when you return.",
      choices: [],
    },

    "forgotten-circle": {
      text:
        "You have heard what the warden sees and what the scholar draws. Both are useful. Neither has " +
        "told you what the circle is for. I have watched the trees there change while the marks stay " +
        "the same, and I've seen enough to know that the guardians still move.",
      choices: [
        {
          text: "What do you think I should look for there?",
          nextNodeId: "forgotten-circle-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "forgotten-circle-questions": {
      text:
        "Because you would carry my answer there and look only for things that confirmed it. I would " +
        "rather you came home with a question of your own.",
      choices: [
        {
          text: "I'll see the place for myself.",
          nextNodeId: "forgotten-circle-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-circle-unbroken",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "forgotten-circle-request": {
      text:
        "Confront ten ancient treants, then ten rune guardians at the Forgotten Circle. Notice what " +
        "they seem to guard, and what they leave alone. If you come back and tell me you saw nothing " +
        "that made sense to you, I will be quite satisfied. It would be worse to return with an answer " +
        "you invented on the way home.",
      choices: [
        {
          text: "I'll tell you what I see, rather than what I think it means.",
          nextNodeId: "forgotten-circle-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-circle-unbroken",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-wardens-path",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "completed",
            },
          ],
        },
        {
          text: "Why won't you tell me what the circle was built for?",
          nextNodeId: "forgotten-circle-questions",
        },
        {
          text: "The circle can wait until I am ready.",
          nextNodeId: "farewell",
        },
      ],
    },

    "forgotten-circle-agreed": {
      text:
        "That's all I ask. The forest will still be here if you have to turn back for food or better " +
        "equipment. The circle does not need another story about somebody who never returned.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "the-circle-unbroken" }],
    },

    "forgotten-circle-advice": {
      text:
        "The treants before the rune guardians. Pay attention to their surroundings, and don't assume " +
        "their existence proves the purpose of the place. The oldest trees have heard enough certainty " +
        "from people who never stopped to look.",
      choices: [
        {
          text: "I've faced the treants and rune guardians.",
          nextNodeId: "forgotten-circle-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-circle-unbroken" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "forgotten-circle-settled": {
      text:
        "And the circle is still there. Good. That is rather more than I hoped when you first asked me " +
        "about it. You've seen the guardians for yourself now; remember that when somebody tries to " +
        "tell you what the place must have been. Some answers will wait until the right question is " +
        "asked.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-circle-unbroken" }],
    },

    "forgotten-circle-afterwards": {
      text:
        "I knew what I had seen, once. That is not quite the same thing. You have your own account now," +
        " and the next traveller will have another. Perhaps one day they'll all make a little more " +
        "sense together.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "food-before-words-discussion": {
      text:
        "People always ask what the old offerings were meant to achieve. I remember a woman who left " +
        "bread on a stone beside the path every morning. She never stayed to see who took it, and she " +
        "never asked what she would receive in return.",
      choices: [
        {
          text: "Who was the food meant for, then?",
          nextNodeId: "food-before-words-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "an-offering-remembered",
              objectiveId: "memory",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "an-offering-remembered",
              objectiveId: "memory",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "food-before-words-heard": {
      text:
        "Anyone who needed it, I suppose. A stranger might take it, a bird might take it, and sometimes" +
        " it lay untouched. People left food before they left words. Tell Idun that I remember the " +
        "kindness more clearly than the explanation for it.",
      choices: [
        { text: "I think she'll understand that.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
