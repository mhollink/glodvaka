import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { theFirstHearth } from "../../../quests/tutorials/001-the-first-hearth";
import { fuelForTheFire } from "../../../quests/tutorials/002-fuel-for-the-fire";

export const astridDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Come, traveller. Rest a while by the fire. The world can wait.",
      choices: [
        {
          text: "Can I help at the hearth?",
          nextNodeId: "food-shortage",
          requirements: questStartRequirements(theFirstHearth),
        },
        {
          text: "I've brought the bread.",
          nextNodeId: "bread-completed",
          requirements: [{ kind: "quest-ready", questId: "the-first-hearth" }],
          effects: [{ kind: "complete-quest", questId: "the-first-hearth" }],
        },
        {
          text: "Could you remind me about the firewood?",
          nextNodeId: "firewood-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: fuelForTheFire.id,
              status: "active",
            },
          ],
        },
        {
          text: "Who are you?",
          nextNodeId: "about-astrid",
        },
        {
          text: "Tell me about Goldvale.",
          nextNodeId: "about-goldvale",
        },
        {
          text: "About the bread you needed...",
          nextNodeId: "bread-preparations",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-first-hearth",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought some lumber for the hearth.",
          nextNodeId: "fresh-lumber",
          requirements: [{ kind: "quest-ready", questId: "fuel-for-the-fire" }],
          effects: [{ kind: "complete-quest", questId: "fuel-for-the-fire" }],
        },
        {
          text: "How is everyone at the hearth?",
          nextNodeId: "after-first-hearth",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-first-hearth",
              status: "completed",
            },
          ],
        },
      ],
    },

    "about-astrid": {
      text:
        "Astrid, though most here call me the Hearthkeeper. I have tended this fire since " +
        "I was a young woman. My mother tended it before me, and her mother before her.",
      choices: [
        {
          text: "Why is the hearth so important?",
          nextNodeId: "the-hearth",
        },
      ],
    },

    "the-hearth": {
      text:
        "A hearth is more than a place to warm your hands. It is where we share our meals, " +
        "remember our ancestors and welcome those who have wandered far from home.",
      choices: [
        {
          text: "Is there anything I can do to help?",
          nextNodeId: "food-shortage",
          requirements: questStartRequirements(theFirstHearth),
        },
        {
          text: "Tell me about Goldvale.",
          nextNodeId: "about-goldvale",
        },
      ],
    },

    "food-shortage": {
      text:
        "The harvest has been kind to us, but there are more mouths to feed than usual. " +
        "Travellers, farmers and Ragnar's watchmen all depend on the hearth. " +
        "I could use another pair of hands preparing some bread for them.",
      choices: [
        {
          text: "Perhaps I could help.",
          nextNodeId: "bread-preparations",
          requirements: questStartRequirements(theFirstHearth),
          effects: [{ kind: "start-quest", questId: "the-first-hearth" }],
        },
        {
          text: "I could use a few coins. What needs doing?",
          nextNodeId: "bread-business",
          requirements: questStartRequirements(theFirstHearth),
        },
        {
          text: "I've never baked a loaf in my life.",
          nextNodeId: "bread-beginner",
          requirements: questStartRequirements(theFirstHearth),
        },
        {
          text: "Perhaps another time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "bread-business": {
      text: "Honest work deserves honest pay. You'll have some coins when the loaves are here, and a little bread of your own besides.",
      choices: [
        {
          text: "Then we have a bargain.",
          nextNodeId: "bread-preparations",
          requirements: questStartRequirements(theFirstHearth),
          effects: [{ kind: "start-quest", questId: theFirstHearth.id }],
        },
        { text: "Not just now.", nextNodeId: "farewell" },
      ],
    },

    "bread-beginner": {
      text: "Neither had I, once. Inga still tells the story of my first loaf, though it becomes blacker with every telling. Begin with flour and the rest will follow.",
      choices: [
        {
          text: "I'll give it a try.",
          nextNodeId: "bread-preparations",
          requirements: questStartRequirements(theFirstHearth),
          effects: [{ kind: "start-quest", questId: theFirstHearth.id }],
        },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },

    "bread-preparations": {
      text:
        "Gather a hundred wheat at Sunfield Farm and mill it into flour in Sunmead. " +
        "That will make fifty loaves of bread. You can bake them here. " +
        "If you bring me thirty and then you can keep the other twenty for your own journey.",
      choices: [
        {
          text: "I have brought the bread.",
          nextNodeId: "bread-completed",
          requirements: [{ kind: "quest-ready", questId: "the-first-hearth" }],
          effects: [{ kind: "complete-quest", questId: "the-first-hearth" }],
        },
        { text: "Where do I begin?", nextNodeId: "bread-directions" },
        { text: "I'd better get to work.", nextNodeId: "farewell" },
      ],
    },

    "bread-directions": {
      text: "The wheat grows at Sunfield Farm. Bodil's mill is in Sunmead. When the flour is ready, come back to Eldenvik's hearth to bake. The bank can hold what you can't carry.",
      choices: [
        { text: "I'll manage from here.", nextNodeId: "farewell" },
        {
          text: "Remind me of the quantities.",
          nextNodeId: "bread-preparations",
        },
      ],
    },

    "bread-completed": {
      text:
        "Ah, the smell of freshly baked bread. You've done a kindness for many people today. " +
        "Take these coins, and may the road be kind to you.",
      choices: [
        { text: "I was glad to help.", nextNodeId: "after-first-hearth" },
        {
          text: "What's kept the hearth so busy?",
          nextNodeId: "after-first-hearth",
        },
        { text: "I'll be on my way.", nextNodeId: "farewell" },
      ],
    },

    "fresh-lumber": {
      text:
        "Oh, wonderful! Edda must have been grateful for the help. And by the looks of your hands, " +
        "you've learned a thing or two about wielding a hatchet.",
      choices: [
        {
          text: "It was the least I could do.",
          nextNodeId: "humble",
        },
        {
          text: "I think I'm getting rather good at woodcutting.",
          nextNodeId: "ambitious",
        },
        {
          text: "You could have warned me how much work chopping wood is.",
          nextNodeId: "complaining",
        },
      ],
    },

    humble: {
      text: "You'd be surprised how few people think that way. A village is built upon small acts of kindness, not grand deeds sung about in distant halls.",
      choices: [
        { text: "What should I learn next?", nextNodeId: "next-tools" },
        { text: "Until next time.", nextNodeId: "farewell" },
      ],
    },

    ambitious: {
      text: "Is that so? Perhaps Edda will have some competition before long! Though I suspect she'll make you carry a few more bundles before she admits it.",
      choices: [
        { text: "What should I learn next?", nextNodeId: "next-tools" },
        { text: "Until next time.", nextNodeId: "farewell" },
      ],
    },

    complaining: {
      text: "And spoil the surprise? Certainly not! At least you've earned yourself a warm place to rest those aching shoulders.",
      choices: [
        { text: "What should I learn next?", nextNodeId: "next-tools" },
        { text: "Until next time.", nextNodeId: "farewell" },
      ],
    },

    "after-first-hearth": {
      text: "The hearth has been busy, and nobody has gone hungry. Small kindnesses travel further than we expect.",
      choices: [
        { text: "I'm glad to hear it.", nextNodeId: "farewell" },
        {
          text: "Is there anything else I can do?",
          nextNodeId: "lumber",
          requirements: questStartRequirements(fuelForTheFire),
        },
      ],
    },

    lumber: {
      text:
        "Fuel for the hearth is slowly running out. Edda normally provides us with lumber from the Oakridge forest, " +
        "but lately she's been struggling to keep up with demand. Bread may keep our bellies full, but it does little to " +
        "keep us warm through the night.",
      choices: [
        {
          text: "Perhaps I could help Edda gather some firewood?",
          nextNodeId: "help-firewood",
          requirements: questStartRequirements(fuelForTheFire),
          effects: [{ kind: "start-quest", questId: fuelForTheFire.id }],
        },
        {
          text: "What happened to the woodcutters?",
          nextNodeId: "lumber-demand",
        },
        {
          text: "I'm afraid I have other things to do.",
          nextNodeId: "farewell",
        },
      ],
    },

    "lumber-demand": {
      text: "There is nothing wrong with their work. There are simply more people at the hearth this season. Edda can't be in two places at once, whatever she might tell you.",
      choices: [
        {
          text: "I'll give her a hand.",
          nextNodeId: "help-firewood",
          requirements: questStartRequirements(fuelForTheFire),
          effects: [{ kind: "start-quest", questId: fuelForTheFire.id }],
        },
        { text: "Perhaps later.", nextNodeId: "farewell" },
      ],
    },

    "help-firewood": {
      text:
        "I'm sure she'd appreciate an extra pair of hands. You'll find her in Oakridge Woods. Tell her I sent you, " +
        "and don't let her convince you to carry half the forest back on your own!",
      choices: [],
    },

    "about-goldvale": {
      text:
        "These lands were once nothing more than scattered farms and woodland trails. " +
        "We built our settlements around the hearths of those who chose to remain. " +
        "But not everything beneath Goldvale belongs to our people.",
      choices: [
        {
          text: "What do you mean?",
          nextNodeId: "old-barrow",
        },
      ],
    },

    "old-barrow": {
      text:
        "Have you heard of the Old Barrow? It was ancient even when my grandmother was a child. " +
        "We once left offerings there to honour the dead. " +
        "Now the dead no longer seem content to remain beneath the earth.",
      choices: [
        {
          text: "Why have the dead risen?",
          nextNodeId: "draugar",
        },
      ],
    },

    draugar: {
      text:
        "The old stories speak of draugar, bound to this world by something stronger than death. " +
        "Vidar believes the markings found within the barrow may explain their unrest. " +
        "I fear such knowledge is beyond me.",
      choices: [
        {
          text: "What sort of markings?",
          nextNodeId: "runes",
        },
        {
          text: "Who is Vidar?",
          nextNodeId: "vidar",
        },
      ],
    },

    runes: {
      text:
        "Runes, or so he calls them. Travellers sometimes return with fragments bearing strange markings. " +
        "Vidar has spent years trying to understand them.",
      choices: [
        {
          text: "Where can I find Vidar?",
          nextNodeId: "vidar",
        },
      ],
    },

    vidar: {
      text:
        "You will find him in Oakridge. He is an unusual man, always collecting old stones and " +
        "listening to stories others would rather forget. Tell him Astrid sent you.",
      onEnter: [{ kind: "set-flag", flagId: "astrid-referred-vidar" }],
      choices: [
        {
          text: "Thank you. I will seek him out.",
          nextNodeId: "farewell",
        },
      ],
    },

    "next-tools": {
      text: "Ask Eirikr in Oakridge about making tools of your own. The old hatchet served you well, but you needn't rely on other people's cast-offs forever.",
      choices: [{ text: "I'll speak to him.", nextNodeId: "farewell" }],
    },

    "firewood-advice": {
      text: "Edda should know what still needs doing. If you've already met her, Eirikr can provide a hatchet. Equip any hatchet at a bank, then cut fifty birch logs and bring them here.",
      choices: [
        {
          text: "I've brought the lumber.",
          nextNodeId: "fresh-lumber",
          requirements: [{ kind: "quest-ready", questId: fuelForTheFire.id }],
          effects: [{ kind: "complete-quest", questId: fuelForTheFire.id }],
        },
        { text: "I'll get back to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "May the embers light your way, traveller.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
