import type { DialogueDefinition } from "@glodvaka/domain";

export const eddaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A sharp hatchet makes the whole day easier.",
      choices: [
        {
          text: "Where does your timber go?",
          nextNodeId: "conversation",
        },
        {
          text: "Do you enjoy working in the woods?",
          nextNodeId: "woodland",
        },
        {
          text: "Astrid sent me. She mentioned you could use some help gathering firewood.",
          nextNodeId: "firewood",
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "helping-hands",
            },
          ],
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Much of it ends up in Oakridge and Eldenvik. The hearth always needs fuel, and Eirikr needs it to put our tools together.",
      choices: [
        {
          text: "Does the type of timber matter?",
          nextNodeId: "materials",
        },
        {
          text: "How did you become a woodcutter?",
          nextNodeId: "family",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    firewood: {
      text: "Ah, word travels quickly around the hearth. She's right, though. It seems I can barely fell a tree before someone comes asking for another bundle of wood.",
      choices: [
        {
          text: "Is there anything I need before I could help?",
          nextNodeId: "tools",
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "helping-hands",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              objectiveId: "helping-hand",
              questId: "fuel-for-the-fire",
            },
          ],
        },
        {
          text: "Point me at the trees. I'll have the hearth stocked in no time.",
          nextNodeId: "tools",
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "helping-hands",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              objectiveId: "helping-hand",
              questId: "fuel-for-the-fire",
            },
          ],
        },
        { text: "Why are you so short of firewood?", nextNodeId: "busy-woods" },
        { text: "I'll come back later.", nextNodeId: "farewell" },
      ],
    },

    "busy-woods": {
      text: "Between the hearth and the workshops, I could keep three people busy. Bring Astrid fifty birch logs and you'll take a good deal of work off my shoulders.",
      choices: [
        {
          text: "You can leave that to me.",
          nextNodeId: "tools",
          requirements: [
            {
              kind: "quest-stage",
              questId: "fuel-for-the-fire",
              stageId: "helping-hands",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "fuel-for-the-fire",
              objectiveId: "helping-hand",
            },
          ],
        },
        { text: "Perhaps another time.", nextNodeId: "farewell" },
      ],
    },

    tools: {
      text: "Well, unless you intend to knock down a birch with your bare hands, you'll need a hatchet first. Speak with Eirikr in Oakridge. He might have something lying around that he can spare.",
      choices: [
        { text: "I'll ask him.", nextNodeId: "farewell" },
        {
          text: "There must be more to woodcutting than that.",
          nextNodeId: "materials",
        },
      ],
    },

    woodland: {
      text: "More than working indoors. There is a quiet hour when even the birds seem to be listening. Then someone drops a branch on their foot and the peace is over.",
      choices: [
        {
          text: "Does the type of timber matter?",
          nextNodeId: "materials",
        },
        {
          text: "How did you become a woodcutter?",
          nextNodeId: "family",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    materials: {
      text: "Ask Eirikr before making a new handle. The stronger tools need suitable timber as well as metal. There is little sense spending all that effort on the head and neglecting the part you hold.",
      choices: [
        {
          text: "How did you become a woodcutter?",
          nextNodeId: "family",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    family: {
      text: "My father was a carpenter, but I preferred fetching his timber to shaping it. He said I had inherited his strong arms and none of his patience. He was probably right.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Mind where the branches fall.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
