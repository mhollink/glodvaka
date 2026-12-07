import type { DialogueDefinition } from "@glodvaka/domain";

export const vidarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text:
        "Forgive me. I was trying to decide whether these two markings were " +
        "made by the same hand. What brings you here?",
      choices: [
        {
          text: "Astrid told me about you.",
          nextNodeId: "astrid",
          requirements: [
            {
              kind: "flag",
              flagId: "astrid-referred-vidar",
            },
          ],
        },
        {
          text: "What are you studying?",
          nextNodeId: "study",
        },
      ],
    },

    astrid: {
      text:
        "Astrid remembers traditions that others have forgotten. " +
        "Her stories about offerings at the Old Barrow are especially interesting. " +
        "She believes the dead have lost their rest; I wonder what once held them there.",
      choices: [
        {
          text: "What happened at the Old Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "Do you believe in the old gods?",
          nextNodeId: "gods",
        },
      ],
    },

    study: {
      text:
        "Fragments, mostly. Some carry marks repeated on stones and objects from different regions. " +
        "I cannot yet tell whether they record words, names, promises or something else entirely.",
      choices: [
        {
          text: "What do the runes mean?",
          nextNodeId: "runes",
        },
        {
          text: "Where were they found?",
          nextNodeId: "origins",
        },
      ],
    },

    barrow: {
      text:
        "We know the place is old. We know the dead rise within it. What we do not know is " +
        "whether the markings were intended to honour the dead or keep them from rising. " +
        "I would rather not mistake one purpose for the other.",
      choices: [
        {
          text: "What are draugar?",
          nextNodeId: "draugar",
        },
        {
          text: "What do the runes mean?",
          nextNodeId: "runes",
        },
      ],
    },

    draugar: {
      text:
        "The stories describe them as the dead who remain bound to the world. " +
        "Some guard what they once possessed; others seem drawn by a purpose " +
        "we cannot understand. A story is not proof, but it is a place to begin.",
      choices: [
        {
          text: "Could the runes be involved?",
          nextNodeId: "runes",
        },
        {
          text: "Is it safe to investigate?",
          nextNodeId: "danger",
        },
      ],
    },

    danger: {
      text:
        "No answer is worth your life. Ragnar can advise you about the dangers, " +
        "and Torsten about equipment. I am interested in understanding the barrow, " +
        "not filling it with more of the dead.",
      choices: [
        {
          text: "I will take care.",
          nextNodeId: "farewell",
        },
      ],
    },

    runes: {
      text:
        "A single mark tells me little. Repeated patterns are more promising. " +
        "I suspect our ancestors knew something we have lost, but I have not " +
        "learned enough to say what. Beware anyone who claims certainty before " +
        "the evidence is found.",
      choices: [
        {
          text: "Where were they found?",
          nextNodeId: "origins",
        },
        {
          text: "Can I bring you fragments?",
          nextNodeId: "fragments",
        },
      ],
    },

    origins: {
      text:
        "Travellers speak of similar markings in distant regions, particularly around " +
        "old stones and forgotten places. I would like to compare those accounts with " +
        "the fragments recovered here in Goldvale.",
      choices: [
        {
          text: "Can I bring you fragments?",
          nextNodeId: "fragments",
        },
        {
          text: "Do you believe in the old gods?",
          nextNodeId: "gods",
        },
      ],
    },

    fragments: {
      text:
        "Keep hold of anything unusual you find. I am not ready to ask you to " +
        "undertake an expedition, but a fragment others dismiss may " +
        "eventually help us understand a larger inscription.",
      choices: [
        {
          text: "I will keep them safe.",
          nextNodeId: "farewell",
        },
      ],
    },

    gods: {
      text:
        "Odin is said to have paid dearly for wisdom. Whether you accept that story " +
        "as history or as a lesson, it reminds us that knowledge rarely comes without " +
        "a cost. I try to ensure the cost is not paid by someone else.",
      choices: [
        {
          text: "What are you studying?",
          nextNodeId: "study",
        },
        {
          text: "Something to think about.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Keep asking questions, traveller. Especially when the answers seem obvious.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
