import type {
  DialogueDefinition,
  RequirementDefinition,
} from "@glodvaka/domain";
import { backpackUpgradesUnlockedFlag } from "../../../merchants/backpack-upgrades";
import { aBurdenWorthCarrying } from "../../../quests/other/a-burden-worth-carrying";
import {
  questComplete,
  questStartRequirements,
} from "../../../quests/quest-start-requirements";
import { tutorialCompleted } from "../../../quests/tutorials";

const questId = aBurdenWorthCarrying.id;

// Let players hear about the job before they meet its skill requirements.
const packOfferRequirements = [
  tutorialCompleted(),
  { kind: "quest-status", questId, status: "not-started" },
] satisfies readonly RequirementDefinition[];

export const haldorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text:
        "A heavy pack is a poor companion on a long road. Though I suppose that depends on the quality " +
        "of the pack.",
      choices: [
        { text: "What do you trade in?", nextNodeId: "conversation" },
        {
          text: "You sound like you speak from experience.",
          nextNodeId: "old-pack",
        },
        { text: "What should I take on the road?", nextNodeId: "packing" },
        {
          text: "I hear you can help me with my pack.",
          nextNodeId: "pack-repairs",
          requirements: packOfferRequirements,
        },
        {
          text: "About the workshop and those supplies...",
          nextNodeId: "pack-repairs-advice",
          requirements: [{ kind: "quest-status", questId, status: "active" }],
        },
        {
          text: "I believe you have everything you need now.",
          nextNodeId: "pack-repairs-settled",
          requirements: [{ kind: "quest-ready", questId }],
        },
        {
          text: "Can we make my pack any larger?",
          nextNodeId: "pack-repairs-afterwards",
          requirements: [questComplete(aBurdenWorthCarrying)],
        },
        { text: "Safe travels.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Provisions, travelling gear, the occasional curiosity. Arnulf sends me goods from the coast, " +
        "and I make sure they find their way inland. Travellers are always forgetting something.",
      choices: [
        { text: "What do they usually forget?", nextNodeId: "packing" },
        { text: "Have you travelled much yourself?", nextNodeId: "old-pack" },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        {
          text: "Why are your shutters closed?",
          nextNodeId: "pack-repairs",
          requirements: packOfferRequirements,
        },
        { text: "I see. Safe travels.", nextNodeId: "farewell" },
      ],
    },

    packing: {
      text:
        "Food, a decent weapon and enough room to carry whatever you find. That last part is often " +
        "overlooked. I have seen miners arrive with packs so full they could scarcely bring home a " +
        "handful of ore.",
      choices: [
        { text: "Has that ever happened to you?", nextNodeId: "old-pack" },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        {
          text: "Perhaps I could use a larger pack.",
          nextNodeId: "pack-repairs",
          requirements: packOfferRequirements,
        },
        {
          text: "What about a larger pack?",
          nextNodeId: "pack-repairs-afterwards",
          requirements: [questComplete(aBurdenWorthCarrying)],
        },
        { text: "I will bear that in mind.", nextNodeId: "farewell" },
      ],
    },

    "old-pack": {
      text:
        "Ha! On the road to Sunmead, a buckle gave way and everything I owned ended up in a ditch. " +
        "While I was gathering my belongings, a goat made off with my supper.",
      choices: [
        { text: "At least the goat ate well.", nextNodeId: "hungry-goat" },
        {
          text: "Did you manage to repair the pack?",
          nextNodeId: "reinforced-packs",
        },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        { text: "I hope your luck has improved.", nextNodeId: "farewell" },
      ],
    },

    "trade-routes": {
      text:
        "Certainly, provided you have a reason to go. Arnulf understands the coast better than I do, " +
        "while I know which inland villages need supplies. A merchant who knows only one market knows " +
        "only half his business.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Safe travels. Mind the buckles.",
      choices: [],
    },

    "hungry-goat": {
      text:
        "Better than I did that evening, certainly. I learned two things that day: never trust a cheap " +
        "buckle, and never turn your back on a hungry goat.",
      choices: [
        {
          text: "Do you make your own packs now?",
          nextNodeId: "reinforced-packs",
        },
        { text: "I will remember that.", nextNodeId: "farewell" },
      ],
    },

    "reinforced-packs": {
      text:
        "I did, eventually. I've been reinforcing my own packs ever since, and word seems to have " +
        "spread. A sturdy pack should last a traveller many years, provided someone knows how to " +
        "put it together properly.",
      choices: [
        {
          text: "Could you reinforce mine as well?",
          nextNodeId: "pack-repairs",
          requirements: packOfferRequirements,
        },
        {
          text: "How are the preparations coming along?",
          nextNodeId: "pack-repairs-advice",
          requirements: [{ kind: "quest-status", questId, status: "active" }],
        },
        {
          text: "Can I come back for a larger pack later?",
          nextNodeId: "pack-repairs-afterwards",
          requirements: [questComplete(aBurdenWorthCarrying)],
        },
        { text: "I'll remember that.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs": {
      text:
        "I'd be glad to help, but my workshop is in a sorry state. One of the shelves gave way " +
        "and took half the workbench with it. With my stock running low as well, I've had to " +
        "keep the shutters closed. A merchant without a shop is little more than a man with " +
        "too much time to tell stories.",
      choices: [
        {
          text: "Perhaps I can help you get the shop open again.",
          nextNodeId: "pack-repairs-request",
        },
        {
          text: "What happened to the rest of your stock?",
          nextNodeId: "pack-repairs-business",
        },
        { text: "I hope your luck improves.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs-business": {
      text:
        "The last of my provisions went to travellers and local households. New goods won't do " +
        "me much good while I've nowhere decent to keep them. If we put the shop in order " +
        "first, I can start receiving stock again.",
      choices: [
        {
          text: "Let's begin with the repairs.",
          nextNodeId: "pack-repairs-request",
        },
        { text: "I'll come back another time.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs-request": {
      text:
        "Fifty oak planks should see the workbench and shelves put right. Then we'll replenish " +
        "my stock and gather what I need to mend your pack. Get me back on my feet, and I'll " +
        "make the first enlargement of your pack free of charge. What do you say?",
      choices: [
        {
          text: "That sounds like a fair bargain.",
          nextNodeId: "pack-repairs-agreed",
          requirements: questStartRequirements(aBurdenWorthCarrying),
          effects: [{ kind: "start-quest", questId }],
        },
        {
          text: "Where could I find the timber?",
          nextNodeId: "pack-repairs-questions",
        },
        {
          text: "I will manage with this pack for now.",
          nextNodeId: "farewell",
        },
      ],
    },

    "pack-repairs-questions": {
      text:
        "There is good oak in Oakridge Woods, and a sawmill in Oakridge itself. If you've " +
        "only worked with birch so far, learn to fell oak and turn it into planks before " +
        "you take on the job. I've no wish to rebuild my shelves a second time.",
      choices: [
        {
          text: "I've worked with oak before. I'll see what I can do.",
          nextNodeId: "pack-repairs-agreed",
          requirements: questStartRequirements(aBurdenWorthCarrying),
          effects: [{ kind: "start-quest", questId }],
        },
        {
          text: "I'll practise a little and come back.",
          nextNodeId: "farewell",
        },
        {
          text: "Remind me of our bargain.",
          nextNodeId: "pack-repairs-request",
        },
      ],
    },

    "pack-repairs-agreed": {
      text:
        "Splendid! Leave the carpentry to me. Fifty oak planks will do nicely. You needn't " +
        "carry every plank on your back; if you've put the timber aside in the bank, I can " +
        "take it from there. The same goes for the rest of our supplies.",
      choices: [
        {
          text: "Let's discuss the repairs.",
          nextNodeId: "pack-repairs-advice",
        },
        { text: "I'll get to work.", nextNodeId: "farewell" },
      ],
    },

    "pack-repairs-advice": {
      text: "Ah, my business partner! How are we getting on?",
      choices: [
        {
          text: "Remind me what you need for the repairs.",
          nextNodeId: "pack-timber",
          requirements: [{ kind: "quest-stage", questId, stageId: "repairs" }],
        },
        {
          text: "I've brought the fifty oak planks.",
          nextNodeId: "pack-timber-delivered",
          requirements: [
            { kind: "quest-objective-ready", questId, objectiveId: "planks" },
          ],
          effects: [
            { kind: "complete-objective", questId, objectiveId: "planks" },
          ],
        },
        {
          text: "What do we need to stock the store?",
          nextNodeId: "pack-stock",
          requirements: [{ kind: "quest-stage", questId, stageId: "stock" }],
        },
        {
          text: "Here are the flour, feathers and cowhides.",
          nextNodeId: "pack-stock-delivered",
          requirements: [
            { kind: "quest-objective-ready", questId, objectiveId: "supplies" },
          ],
          effects: [
            { kind: "complete-objective", questId, objectiveId: "supplies" },
          ],
        },
        {
          text: "What materials do you need for the pack?",
          nextNodeId: "pack-materials",
          requirements: [{ kind: "quest-stage", questId, stageId: "backpack" }],
        },
        {
          text: "I've brought the silk, cloth and brass.",
          nextNodeId: "pack-materials-delivered",
          requirements: [
            { kind: "quest-objective-ready", questId, objectiveId: "upgrades" },
          ],
          effects: [
            { kind: "complete-objective", questId, objectiveId: "upgrades" },
          ],
        },
        {
          text: "I believe you have everything you need now.",
          nextNodeId: "pack-repairs-settled",
          requirements: [{ kind: "quest-ready", questId }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "greeting" },
      ],
    },

    "pack-timber": {
      text:
        "Fifty oak planks. Oakridge Woods has the timber, and the sawmill at Oakridge " +
        "can make the planks from the logs. I'll take care of fitting them when they arrive.",
      choices: [
        { text: "About the timber...", nextNodeId: "pack-repairs-advice" },
        { text: "I'll return with the planks.", nextNodeId: "farewell" },
      ],
    },

    "pack-timber-delivered": {
      text:
        "Ah, proper oak! That's enough to rebuild the bench and put up shelves that won't " +
        "come down at the first opportunity. Once I've put these to use, all I'll need is " +
        "something worth putting on those shelves.",
      choices: [
        { text: "What should we fill them with?", nextNodeId: "pack-stock" },
        { text: "I'll return soon.", nextNodeId: "farewell" },
      ],
    },

    "pack-stock": {
      text:
        "A hundred measures of flour, two hundred and fifty feathers and fifty cowhides. " +
        "The flour will keep travelling cooks supplied, the feathers are useful to fletchers, " +
        "and there's always a craftsman looking for good hides. A little of everything is " +
        "what makes a provisioner's shop worth visiting.",
      choices: [
        {
          text: "Where should I look for those supplies?",
          nextNodeId: "pack-stock-guidance",
        },
        { text: "About the delivery...", nextNodeId: "pack-repairs-advice" },
        { text: "I'll gather what you need.", nextNodeId: "farewell" },
      ],
    },

    "pack-stock-guidance": {
      text:
        "Sunfield Farm is a good place to start. There's wheat for the mill, chickens " +
        "for feathers and cattle for hides. Bring what you can gather, and leave the " +
        "heavier goods in the bank until you're ready to make the delivery.",
      choices: [
        { text: "Let me see that list again.", nextNodeId: "pack-stock" },
        { text: "I'll make my way there.", nextNodeId: "farewell" },
      ],
    },

    "pack-stock-delivered": {
      text:
        "Now there's a sight I thought I'd have to wait a season to see. Sturdy shelves, " +
        "a good supply of wares and a workshop fit for business. But I haven't forgotten " +
        "our bargain. Before I open the shutters again, let's see to that pack of yours.",
      choices: [
        {
          text: "What do you need to reinforce it?",
          nextNodeId: "pack-materials",
        },
        { text: "I'll be back shortly.", nextNodeId: "farewell" },
      ],
    },

    "pack-materials": {
      text:
        "Seventy-five lengths of spider silk for strong stitching, a hundred cloth scraps " +
        "for lining and pockets, and fifty brass ingots for rings and buckles. That will " +
        "give me enough material to set up a proper pack-making bench and make yours " +
        "the first pack to leave it.",
      choices: [
        {
          text: "Where could I find materials like those?",
          nextNodeId: "pack-materials-guidance",
        },
        { text: "About the materials...", nextNodeId: "pack-repairs-advice" },
        { text: "I'll bring them when I can.", nextNodeId: "farewell" },
      ],
    },

    "pack-materials-guidance": {
      text:
        "The spiders in the Greenwoods produce wonderfully strong silk, though I wouldn't " +
        "go tugging at their webs unprepared. The outlaws carry scraps of cloth, and " +
        "Torsten's forge in Riverbend is a good place to work the brass. I'd much rather " +
        "use a proper metal fastening than trust another cheap buckle.",
      choices: [
        {
          text: "Let me see what you need again.",
          nextNodeId: "pack-materials",
        },
        { text: "I'll keep that in mind.", nextNodeId: "farewell" },
      ],
    },

    "pack-materials-delivered": {
      text:
        "Fine silk, sound brass and more cloth than I've seen in months. You've kept your " +
        "side of the bargain, and then some. I've everything I need to make packs again.",
      choices: [
        {
          text: "So, are you ready to open for business?",
          nextNodeId: "pack-repairs-settled",
          requirements: [{ kind: "quest-ready", questId }],
        },
        {
          text: "I'll speak to you again in a moment.",
          nextNodeId: "farewell",
        },
      ],
    },

    "pack-repairs-settled": {
      text:
        "Open for business, thanks to you! Here, take these twelve hundred coins for your " +
        "trouble. As promised, the first enlargement of your pack is on me. Ask to Trade " +
        "when you're ready to claim it. If you ever need a larger one, come back when " +
        "your purse and shoulders can bear the extra weight.",
      choices: [
        {
          text: "What if I need an even larger pack later?",
          nextNodeId: "pack-repairs-afterwards",
        },
        {
          text: "It's been a pleasure doing business.",
          nextNodeId: "farewell",
        },
      ],
      onEnter: [
        { kind: "complete-quest", questId },
        { kind: "set-flag", flagId: backpackUpgradesUnlockedFlag },
      ],
    },

    "pack-repairs-afterwards": {
      text:
        "Any time. The first enlargement is free, and the later ones will be here when " +
        "you've the coin and strength to carry them. That goat is still somewhere out " +
        "there, mind you. A larger pack just means a larger lunch for it if you aren't careful.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
