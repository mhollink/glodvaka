import type { DialogueDefinition } from "@glodvaka/domain";

export const vidarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text:
        "Forgive me. I was trying to decide whether these two markings were made by the same hand. What" +
        " brings you here?",
      choices: [
        {
          text: "Astrid told me about you.",
          nextNodeId: "astrid",
          requirements: [{ kind: "flag", flagId: "astrid-referred-vidar" }],
        },
        { text: "What are you studying?", nextNodeId: "study" },
        {
          text: "What were you hoping to learn at the barrow?",
          nextNodeId: "unquiet-graves-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "active",
            },
          ],
        },
        {
          text: "The barrow has yielded some answers.",
          nextNodeId: "unquiet-graves-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-forgotten-barrow" },
          ],
        },
        {
          text: "Have a look at this unusual piece of stone.",
          nextNodeId: "mirrored-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
            { kind: "flag", flagId: "quest-loot:inscribed-barrow-shard" },
          ],
        },
        {
          text: "Have you had any luck comparing the marks?",
          nextNodeId: "mirrored-marks-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the six fragments for comparison.",
          nextNodeId: "mirrored-marks-settled",
          requirements: [{ kind: "quest-ready", questId: "whispers-in-stone" }],
        },
        {
          text: "Here is the shard I mentioned. Would you like to examine it?",
          nextNodeId: "shard-on-table-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "whispers-in-stone",
              objectiveId: "shard",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    astrid: {
      text:
        "Astrid remembers traditions that others have forgotten. Her stories about offerings at the Old" +
        " Barrow are especially interesting. She believes the dead have lost their rest; I wonder what " +
        "once held them there.",
      choices: [
        { text: "What happened at the Old Barrow?", nextNodeId: "barrow" },
        { text: "Do you believe in the old gods?", nextNodeId: "gods" },
      ],
    },

    study: {
      text:
        "Fragments, mostly. Some carry marks repeated on stones and objects from different regions. I " +
        "cannot yet tell whether they record words, names, promises or something else entirely.",
      choices: [
        { text: "What do the runes mean?", nextNodeId: "runes" },
        { text: "Where were they found?", nextNodeId: "origins" },
        {
          text: "Do any of these markings come from the Old Barrow?",
          nextNodeId: "barrow",
        },
      ],
    },

    barrow: {
      text:
        "We know the place is old. We know the dead rise within it. What we do not know is whether the " +
        "markings were intended to honour the dead or keep them from rising. I would rather not mistake" +
        " one purpose for the other.",
      choices: [
        { text: "What are draugar?", nextNodeId: "draugar" },
        { text: "What do the runes mean?", nextNodeId: "runes" },
        {
          text: "Could someone who knows the burial customs help?",
          nextNodeId: "unquiet-graves",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
      ],
    },

    draugar: {
      text:
        "The stories describe them as the dead who remain bound to the world. Some guard what they once" +
        " possessed; others seem drawn by a purpose we cannot understand. A story is not proof, but it " +
        "is a place to begin.",
      choices: [
        { text: "Could the runes be involved?", nextNodeId: "runes" },
        { text: "Is it safe to investigate?", nextNodeId: "danger" },
      ],
    },

    danger: {
      text:
        "No answer is worth your life. Ragnar can advise you about the dangers, and Torsten about " +
        "equipment. I am interested in understanding the barrow, not filling it with more of the dead.",
      choices: [
        {
          text: "Would it help if I investigated the barrow?",
          nextNodeId: "unquiet-graves",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        {
          text: "Has your view of the barrow changed?",
          nextNodeId: "unquiet-graves-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
          ],
        },
        { text: "I will take care.", nextNodeId: "farewell" },
      ],
    },

    runes: {
      text:
        "A single mark tells me little. Repeated patterns are more promising. I suspect our ancestors " +
        "knew something we have lost, but I have not learned enough to say what. Beware anyone who " +
        "claims certainty before the evidence is found.",
      choices: [
        { text: "Where were they found?", nextNodeId: "origins" },
        { text: "Can I bring you fragments?", nextNodeId: "fragments" },
        {
          text: "Here is the shard I mentioned. Would you like to examine it?",
          nextNodeId: "shard-on-table-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "whispers-in-stone",
              objectiveId: "shard",
            },
          ],
        },
      ],
    },

    origins: {
      text:
        "Travellers speak of similar markings in distant regions, particularly around old stones and " +
        "forgotten places. I would like to compare those accounts with the fragments recovered here in " +
        "Goldvale.",
      choices: [
        { text: "Can I bring you fragments?", nextNodeId: "fragments" },
        { text: "Do you believe in the old gods?", nextNodeId: "gods" },
      ],
    },

    fragments: {
      text:
        "Keep hold of anything unusual you find. A fragment others dismiss may eventually help us " +
        "understand a larger inscription. The shapes matter, but so does knowing where each piece came " +
        "from.",
      choices: [
        {
          text: "I found a shard with two mirrored marks.",
          nextNodeId: "mirrored-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
            { kind: "flag", flagId: "quest-loot:inscribed-barrow-shard" },
          ],
        },
        {
          text: "Do you think we will ever understand the marks?",
          nextNodeId: "mirrored-marks-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "completed",
            },
          ],
        },
        { text: "I will keep them safe.", nextNodeId: "farewell" },
      ],
    },

    gods: {
      text:
        "Odin is said to have paid dearly for wisdom. Whether you accept that story as history or as a " +
        "lesson, it reminds us that knowledge rarely comes without a cost. I try to ensure the cost is " +
        "not paid by someone else.",
      choices: [
        { text: "What are you studying?", nextNodeId: "study" },
        { text: "Something to think about.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep asking questions, traveller. Especially when the answers seem obvious.",
      choices: [],
    },

    "unquiet-graves": {
      text:
        "Hrothgar has watched the Old Barrow for years. He remembers offerings Astrid only knows " +
        "through her grandmother's stories. I would go myself, but I have neither the training nor the " +
        "sense to pretend I'm good with a sword.",
      choices: [
        {
          text: "What would you need to know?",
          nextNodeId: "unquiet-graves-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "unquiet-graves-request": {
      text:
        "Speak to Hrothgar before disturbing anything. Then defeat fifteen skeletons and ten zombies at" +
        " the Old Barrow and observe where the dead seem to linger. I am asking you to investigate the " +
        "burial place, not to collect trophies from it.",
      choices: [
        {
          text: "I'll speak to Hrothgar and take care.",
          nextNodeId: "unquiet-graves-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-forgotten-barrow" }],
        },
        {
          text: "I would rather learn more about the barrow first.",
          nextNodeId: "farewell",
        },
      ],
    },

    "unquiet-graves-agreed": {
      text:
        "Please do. His memories matter as much as anything you find in the ground. Come back after " +
        "you've confronted the restless dead; we can compare his account with your own.",
      choices: [],
    },

    "unquiet-graves-advice": {
      text:
        "Start with Hrothgar's account of the offerings. Only afterwards should you confront the " +
        "skeletons and zombies. If you happen upon any unusual marked stones in your travels, keep " +
        "them. They may help us ask a better question later.",
      choices: [
        {
          text: "The barrow has yielded some answers.",
          nextNodeId: "unquiet-graves-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-forgotten-barrow" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "unquiet-graves-settled": {
      text:
        "So the dead remain near places that mattered to them, rather than wandering blindly. " +
        "Interesting. That still leaves the question of what holds them there. If you recover anything " +
        "with unusual marks, bring it to me. A small piece of stone may yet prove more useful than a " +
        "pile of bones.",
      choices: [
        {
          text: "Actually, I found an unusual shard.",
          nextNodeId: "mirrored-marks",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
            { kind: "flag", flagId: "quest-loot:inscribed-barrow-shard" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "complete-quest", questId: "the-forgotten-barrow" }],
    },

    "unquiet-graves-afterwards": {
      text:
        "I've become rather less willing to call it an ordinary grave. That is not quite an answer, I " +
        "know, but sometimes the first useful discovery is that the original question was wrong.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "mirrored-marks": {
      text:
        "May I? Ah. Look at that second stroke. It isn't merely similar to the first; it is reversed. " +
        "Most of the fragments people bring me are too damaged to make that distinction. Yours may be " +
        "rather special.",
      choices: [
        {
          text: "Can we find out what the markings mean?",
          nextNodeId: "mirrored-marks-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "mirrored-marks-questions": {
      text:
        "Runes is the word we use when a mark looks deliberate and we don't know how to read it. That " +
        "is a description of our ignorance, not proof of what the mark can do.",
      choices: [
        {
          text: "Then let's compare the marks.",
          nextNodeId: "mirrored-marks-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
            { kind: "flag", flagId: "quest-loot:inscribed-barrow-shard" },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "mirrored-marks-request": {
      text:
        "Perhaps, if we resist the temptation to decide too soon. I'd like you to leave that shard with" +
        " me for examination, and afterwards bring six ordinary rune fragments. Comparing the repeated " +
        "strokes is more promising than guessing at their meaning.",
      choices: [
        {
          text: "You can examine it.",
          nextNodeId: "mirrored-marks-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
            { kind: "flag", flagId: "quest-loot:inscribed-barrow-shard" },
          ],
        },
        {
          text: "Are they runes, then?",
          nextNodeId: "mirrored-marks-questions",
        },
        { text: "I will keep the shard safe for now.", nextNodeId: "farewell" },
      ],
    },

    "mirrored-marks-agreed": {
      text:
        "Thank you. Let us deal with the shard first, while we have the chance. Once I've examined it, " +
        "we'll need the other six fragments to see whether the pattern repeats.",
      choices: [
        {
          text: "Here is the shard I mentioned. Would you like to examine it?",
          nextNodeId: "shard-on-table-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "whispers-in-stone",
              objectiveId: "shard",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "start-quest", questId: "whispers-in-stone" }],
    },

    "mirrored-marks-advice": {
      text:
        "The unusual shard is the starting point. I need to examine it before comparing six ordinary " +
        "rune fragments; those you already have banked will do. I'd rather have several imperfect " +
        "pieces than a perfect explanation invented from one.",
      choices: [
        {
          text: "Here is the shard I mentioned. Would you like to examine it?",
          nextNodeId: "shard-on-table-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "whispers-in-stone",
              objectiveId: "shard",
            },
          ],
        },
        {
          text: "Should I leave the unusual shard here?",
          nextNodeId: "mirrored-marks-shard-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "whispers-in-stone",
              stageId: "shard",
            },
          ],
        },
        {
          text: "What other pieces are worth bringing?",
          nextNodeId: "mirrored-marks-fragments-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "whispers-in-stone",
              stageId: "fragments",
            },
          ],
        },
        {
          text: "I've brought the six fragments for comparison.",
          nextNodeId: "mirrored-marks-settled",
          requirements: [{ kind: "quest-ready", questId: "whispers-in-stone" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "mirrored-marks-settled": {
      text:
        "There it is again, in a different arrangement. The mark is older than our villages. Rurik in " +
        "Stonehelm and Alva in Alvheim may recognise related patterns. I won't call it a spell until " +
        "someone can show me what it does. We have enough here to ask them a sensible question.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "whispers-in-stone" }],
    },

    "mirrored-marks-afterwards": {
      text:
        "I hope we will, though perhaps they will turn out to mean something rather different from what" +
        " we expect. Rurik has a surveyor's eye; Alva is better than I am at recording damaged " +
        "inscriptions. Ask them what they think.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "shard-on-table-discussion": {
      text:
        "Very much so. Hold it against the light a moment. That second stroke is not damage, as I first" +
        " thought. I would like to keep it beside my other fragments while I compare them; may I?",
      choices: [
        {
          text: "Yes, keep the shard for your study.",
          nextNodeId: "shard-on-table-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "whispers-in-stone",
              objectiveId: "shard",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "whispers-in-stone",
              objectiveId: "shard",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "shard-on-table-heard": {
      text:
        "Thank you. The two marks are deliberate. I have seen similar strokes in accounts from " +
        "Ironridge, although I cannot yet tell whether they serve the same purpose. Six ordinary rune " +
        "fragments would give us something to compare with this one. Let us find out whether the " +
        "pattern repeats before we decide what it says.",
      choices: [
        {
          text: "What should I do next?",
          nextNodeId: "mirrored-marks-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "whispers-in-stone",
              status: "active",
            },
          ],
        },
        { text: "I'll bring the other fragments.", nextNodeId: "farewell" },
      ],
    },

    "mirrored-marks-shard-guidance": {
      text: "Yes. I want to examine that piece before we compare the common fragments.",
      choices: [
        { text: "I understand.", nextNodeId: "mirrored-marks-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "mirrored-marks-fragments-guidance": {
      text:
        "Six ordinary rune fragments, such as those the draugar leave at the Old Barrow. Banked pieces " +
        "will do. I want a comparison, not a particular origin for every fragment.",
      choices: [
        { text: "I understand.", nextNodeId: "mirrored-marks-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
