import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { moreThanMorsel } from "../../../quests/tutorials/006-more-than-morsel";

export const bjarneDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I once crossed the northern mountains with nothing but a sword and a sack of bread.",
      choices: [
        {
          text: "I've learned to catch and cook fish. Any advice for the road?",
          nextNodeId: "road-meals",
          requirements: questStartRequirements(moreThanMorsel),
        },
        {
          text: "Remind me how to prepare those meals.",
          nextNodeId: "meal-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: moreThanMorsel.id,
              status: "active",
            },
          ],
        },
        {
          text: "I've prepared the hearthbread meals.",
          nextNodeId: "meal-complete",
          requirements: [{ kind: "quest-ready", questId: moreThanMorsel.id }],
        },
        {
          text: "Any more advice for the road?",
          nextNodeId: "meal-next",
          requirements: [
            {
              kind: "quest-status",
              questId: moreThanMorsel.id,
              status: "completed",
            },
          ],
        },
        {
          text: "What was it like?",
          nextNodeId: "conversation",
        },
        {
          text: "Why did you stop adventuring?",
          nextNodeId: "retirement",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Cold enough to freeze the words in your mouth. Of course, the last time I told that story I had a cloak. Never let a good detail spoil a tale.",
      choices: [
        {
          text: "Did anything else happen in the mountains?",
          nextNodeId: "mountains",
        },
        {
          text: "Do you know Ragnar well?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    retirement: {
      text: "My knees began predicting the weather more accurately than the fishermen. Besides, I had spent years sleeping on stones and eating cold food. Astrid offered me a seat by the hearth, and for once I had the good sense to accept.",
      choices: [
        {
          text: "Did anything else happen in the mountains?",
          nextNodeId: "mountains",
        },
        {
          text: "Do you know Ragnar well?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    mountains: {
      text: "We met a guide who insisted a distant ridge was a sleeping giant. I laughed until I saw how badly he wanted us to turn back. These days I cannot remember whether it was the giant or the storm that frightened him.",
      choices: [
        {
          text: "Do you know Ragnar well?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    watch: {
      text: "I knew him when he thought a heavy sword could solve every problem. Now he worries about the people carrying the swords. That is a better kind of warrior, though I would never spoil his reputation by telling him so.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "road-meals": {
      text:
        "That I do! I once lived on nothing but bream for a fortnight. By the end, even the fish were beginning to look sorry for me. " +
        "Have you learned to make anything more interesting with your catch?",
      choices: [
        {
          text: "Fish and bread have served me well so far.",
          nextNodeId: "meal-practical",
        },
        {
          text: "Did the fish start telling you stories, too?",
          nextNodeId: "meal-joke",
        },
        {
          text: "I'd like to learn a proper recipe.",
          nextNodeId: "meal-recipe",
        },
        { text: "Perhaps another time.", nextNodeId: "farewell" },
      ],
    },

    "meal-practical": {
      text: "They will, for a time. But every piece of food takes room in your pack. A properly prepared meal can free up space for whatever you find on the road.",
      choices: [
        { text: "What would you make?", nextNodeId: "meal-recipe" },
        { text: "I'll bear that in mind.", nextNodeId: "farewell" },
      ],
    },

    "meal-joke": {
      text: "Only the pike. Terrible conversationalists, the lot of them. In truth, a handful of wild berries and some good bread made the next supper infinitely more tolerable.",
      choices: [
        { text: "How did you prepare it?", nextNodeId: "meal-recipe" },
        { text: "I'll leave you to your fish tales.", nextNodeId: "farewell" },
      ],
    },

    "meal-recipe": {
      text:
        "Bream on Hearthbread. A cooked bream, a loaf of bread and two elderberries make one serving. " +
        "Gather twenty elderberries in Sunmead Meadow; Embla knows the hedgerows. " +
        "Then make ten servings here at the hearth. Use the bread and fish you have already made, or prepare more if you're short.",
      choices: [
        {
          text: "I'll make enough for the road.",
          nextNodeId: "meal-agreed",
          requirements: questStartRequirements(moreThanMorsel),
        },
        { text: "Why elderberries?", nextNodeId: "meal-berries" },
        { text: "Ten meals? What about my pack?", nextNodeId: "meal-pack" },
        { text: "I'm not ready to leave yet.", nextNodeId: "farewell" },
      ],
    },

    "meal-berries": {
      text: "Something tart makes a welcome change from river fish. Embla can point you towards the right bushes, and the hearth will do the rest.",
      choices: [
        {
          text: "I'll gather them.",
          nextNodeId: "meal-agreed",
          requirements: questStartRequirements(moreThanMorsel),
        },
        { text: "Remind me of the recipe.", nextNodeId: "meal-recipe" },
        { text: "Maybe later.", nextNodeId: "farewell" },
      ],
    },

    "meal-pack": {
      text: "Make them in batches. The bank is close to the hearth, and there is no need to carry the whole lot at once. You only need to prepare ten, not present ten to me.",
      choices: [
        {
          text: "That sounds manageable.",
          nextNodeId: "meal-agreed",
          requirements: questStartRequirements(moreThanMorsel),
        },
        { text: "Remind me of the recipe.", nextNodeId: "meal-recipe" },
        { text: "I'll come back later.", nextNodeId: "farewell" },
      ],
    },

    "meal-agreed": {
      text: "Good! Start with the berries, then come back to Eldenvik to cook. Keep everything you make. I've no intention of eating your provisions before you've even left the village.",
      onEnter: [{ kind: "start-quest", questId: moreThanMorsel.id }],
      choices: [{ text: "I'll get started.", nextNodeId: "farewell" }],
    },

    "meal-advice": {
      text: "Twenty elderberries from Sunmead Meadow first, then ten servings at the Eldenvik hearth. Each needs a cooked bream, a loaf of bread and two berries. The meals are yours.",
      choices: [
        {
          text: "I've made the meals.",
          nextNodeId: "meal-complete",
          requirements: [{ kind: "quest-ready", questId: moreThanMorsel.id }],
        },
        { text: "What if I run out of room?", nextNodeId: "meal-advice-pack" },
        { text: "I'll get back to it.", nextNodeId: "farewell" },
      ],
    },

    "meal-advice-pack": {
      text: "Make as many as your pack permits, bank the finished meals and start another batch. There's no medal for carrying twenty berries in one trip.",
      choices: [
        { text: "Good advice.", nextNodeId: "meal-advice" },
        { text: "Back to the hearth, then.", nextNodeId: "farewell" },
      ],
    },

    "meal-complete": {
      text: "Now that smells like a supper worth walking home for! You've learned to catch your food, make your bread and find what the land can offer. Better still, you've learned how to put it all together.",
      onEnter: [{ kind: "complete-quest", questId: moreThanMorsel.id }],
      choices: [
        { text: "I appreciate the lesson, Bjarne.", nextNodeId: "meal-next" },
        {
          text: "Care to hear about the fish I caught?",
          nextNodeId: "meal-brag",
        },
        { text: "I'm ready for a real adventure.", nextNodeId: "meal-next" },
      ],
    },

    "meal-brag": {
      text: "Ha! Give it a few years and that bream will be as long as your arm. Tell me the story when you return, and I'll pretend I've never heard it before.",
      choices: [{ text: "What should I do next?", nextNodeId: "meal-next" }],
    },

    "meal-next": {
      text:
        "Speak to Ragnar here in Eldenvik. He's always looking for people who can look after themselves. " +
        "Take your meals and make sure you've decent gear before you set out. Remember that coming home " +
        "is the best part of any adventure.",
      choices: [{ text: "I'll see what he needs.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Come back when you have a story of your own.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
