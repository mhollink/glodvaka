import type { DialogueDefinition } from "@glodvaka/domain";

export const gunnarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A weapon should be judged by its work, not its polish.",
      choices: [
        { text: "Do you know Torsten?", nextNodeId: "conversation" },
        { text: "Why did you settle in Sindergard?", nextNodeId: "smithing" },
        {
          text: "What did your master look for in a blade?",
          nextNodeId: "old-masters-lesson-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "active",
            },
          ],
        },
        {
          text: "I've made the steel sword myself.",
          nextNodeId: "old-masters-lesson-settled",
          requirements: [{ kind: "quest-ready", questId: "a-masters-measure" }],
        },
        {
          text: "What do you hope to learn from the Forgotten Forge?",
          nextNodeId: "forge-before-us-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "active",
            },
          ],
        },
        {
          text: "I've confronted Grjotarr and seen the old forge.",
          nextNodeId: "forge-before-us-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-forgotten-forge" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "We learned from the same master. Torsten makes respectable tools, although I would never let " +
        "him hear me say that.",
      choices: [
        { text: "What was your old master like?", nextNodeId: "master" },
        { text: "Who else makes good equipment?", nextNodeId: "other-smiths" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    smithing: {
      text:
        "The ores of Ironridge bring a smith plenty of work. More importantly, the people here judge me" +
        " by whether the work holds up. Ragna catches mistakes I might otherwise miss, especially when " +
        "it comes to armour.",
      choices: [
        { text: "What was your old master like?", nextNodeId: "master" },
        { text: "Who else makes good equipment?", nextNodeId: "other-smiths" },
        {
          text: "I'd like to learn how you judge a steel blade.",
          nextNodeId: "old-masters-lesson",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 30 },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    master: {
      text:
        "He would place two finished pieces on a bench and ask which was ours. Torsten always " +
        "recognised his own work. I always recognised the faults in mine. Neither answer impressed our " +
        "master as much as we hoped.",
      choices: [
        { text: "Who else makes good equipment?", nextNodeId: "other-smiths" },
        {
          text: "What would your old master have asked of me?",
          nextNodeId: "old-masters-lesson",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 30 },
          ],
        },
        {
          text: "I think I understand your master's lesson now.",
          nextNodeId: "old-masters-lesson-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    "other-smiths": {
      text:
        "Ivar works metals in Ashenfields that would challenge any of us. Torsten has a better " +
        "understanding of what a new adventurer needs. A smith who cannot learn from another smith has " +
        "probably stopped improving.",
      choices: [
        {
          text: "Rurik has been comparing markings at the ruins. Could the Forgotten Forge tell us more?",
          nextNodeId: "forge-before-us",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "Would you ever try to recreate the old forge?",
          nextNodeId: "forge-before-us-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Let your work speak for you.",
      choices: [],
    },

    "old-masters-lesson": {
      text:
        "Torsten and I were both very sure of ourselves when we began. Our master took a blade I'd " +
        "spent days polishing, gave it one look, and asked why I'd bothered polishing a poor edge. I " +
        "was furious for a week. He was right, of course.",
      choices: [
        {
          text: "How would you put my smithing to the test?",
          nextNodeId: "old-masters-lesson-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "old-masters-lesson-request": {
      text:
        "Make twelve steel ingots from iron ore and coal, then forge a steel sword. Smithing thirty for" +
        " the ingots, a little more for the blade. Keep it afterwards. I am interested in the skill of " +
        "the person who makes it, not in adding another sword to my shelves.",
      choices: [
        {
          text: "I'll put my own work to the test.",
          nextNodeId: "old-masters-lesson-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-weight-of-iron",
              status: "completed",
            },
            { kind: "skill-level", skillId: "smithing", level: 30 },
          ],
          effects: [{ kind: "start-quest", questId: "a-masters-measure" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "old-masters-lesson-agreed": {
      text:
        "Good. Let the ingots teach you what the material will do before you put the blade on the " +
        "anvil. If Torsten were here he'd say the same, then find some other detail to complain about.",
      choices: [],
    },

    "old-masters-lesson-advice": {
      text:
        "A sound edge, made by a smith who understood the metal. Smelt twelve steel ingots before " +
        "making the steel sword; there's no sense skipping the work that gives the blade its character.",
      choices: [
        {
          text: "I've made the steel sword myself.",
          nextNodeId: "old-masters-lesson-settled",
          requirements: [{ kind: "quest-ready", questId: "a-masters-measure" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "old-masters-lesson-settled": {
      text:
        "Good. Twelve ingots and a sword made with your own hands. Don't get used to praise from a " +
        "smith; there is always something left to learn. Keep the blade and see how it serves you.",
      choices: [
        {
          text: "What can the oldest forges teach us?",
          nextNodeId: "forge-before-us",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "Rurik and I have learned something about the old markings.",
          nextNodeId: "forge-before-us",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "complete-quest", questId: "a-masters-measure" }],
    },

    "old-masters-lesson-afterwards": {
      text:
        "Then try not to forget it when the metal grows rarer and the blades more impressive. The work " +
        "underneath the shine is what matters.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "forge-before-us": {
      text:
        "There is a place in these mountains older than any workshop I know. Rurik thinks the marks " +
        "around the ruins have something to do with it. I have spent a lifetime learning to make metal " +
        "useful, and even I cannot say what work went on there.",
      choices: [
        {
          text: "Have you considered looking at it yourself?",
          nextNodeId: "forge-before-us-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "forge-before-us-questions": {
      text:
        "Then the first sensible thing a smith can do is admit that he may be the wrong person to " +
        "explain it. Rurik's survey and the rune scholars' records might matter as much as my " +
        "experience.",
      choices: [
        {
          text: "I'll see what remains of the forge.",
          nextNodeId: "forge-before-us-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "completed",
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

    "forge-before-us-request": {
      text:
        "I have also considered the creature guarding it and decided a smith with a bad knee is " +
        "unlikely to make a useful expedition. Grjotarr stands at the Forgotten Forge. If you are " +
        "willing and able to face it, bring back an account of the place. I want to understand the " +
        "craft, not to ask you to drag an anvil out of a ruin.",
      choices: [
        {
          text: "I'll see what remains of the forge.",
          nextNodeId: "forge-before-us-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-forge",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-masters-measure",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "stones-that-speak",
              status: "completed",
            },
          ],
        },
        {
          text: "What if it was never meant for ordinary metal?",
          nextNodeId: "forge-before-us-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "forge-before-us-agreed": {
      text:
        "Don't mistake my curiosity for an order to risk your life. If Grjotarr proves beyond you, come" +
        " back when you have better equipment and food. The old forge has waited long enough already.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "the-forgotten-forge" }],
    },

    "forge-before-us-advice": {
      text:
        "Whether anything there resembles the work of a smith today. Face Grjotarr when you're " +
        "prepared; afterwards tell me what you saw, even if it raises more questions than it answers.",
      choices: [
        {
          text: "I've confronted Grjotarr and seen the old forge.",
          nextNodeId: "forge-before-us-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-forgotten-forge" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "forge-before-us-settled": {
      text:
        "So it isn't simply a larger version of ours. I wonder how much of the old craft was lost and " +
        "how much was never understood in the first place. Ivar at Muspelgard works metal under " +
        "conditions that would frighten most smiths. He might see something in your account that I've " +
        "missed.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-forgotten-forge" }],
    },

    "forge-before-us-afterwards": {
      text:
        "Not on the strength of a story. First I'd need to understand what its makers intended it to " +
        "do. Ivar may help us ask a better question.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
