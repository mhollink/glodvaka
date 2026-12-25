import type { DialogueDefinition } from "@glodvaka/domain";
import {
  questComplete,
  questStartRequirements,
} from "../../../quests/quest-start-requirements";
import { honourAmongThieves } from "../../../quests/thieves-and-robbers/001-honour-among-thieves";
import { theSerpentsHead } from "../../../quests/thieves-and-robbers/002-the-serpents-head";
import { noSafeHaven } from "../../../quests/thieves-and-robbers/004-no-safe-haven";

export const thievesAndRobbersDialogueNodes = {
  "watch-business": {
    text: "There's seldom a shortage of work for the watch. What brings you to me?",
    choices: [
      {
        text: "I've heard about trouble with the outlaws.",
        nextNodeId: "honour-offer",
        requirements: questStartRequirements(honourAmongThieves),
      },
      {
        text: "About the outlaws and our preparations...",
        nextNodeId: "honour-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: honourAmongThieves.id,
            status: "active",
          },
        ],
      },
      {
        text: "Has anything changed since we broke up the camp?",
        nextNodeId: "serpent-offer",
        requirements: questStartRequirements(theSerpentsHead),
      },
      {
        text: "About the hunt for the outlaw leader...",
        nextNodeId: "serpent-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: theSerpentsHead.id,
            status: "active",
          },
        ],
      },
      {
        text: "Remind me who I should speak to on the coast.",
        nextNodeId: "westshore-referral",
        requirements: [
          questComplete(theSerpentsHead),
          {
            kind: "quest-status",
            questId: noSafeHaven.id,
            status: "not-started",
          },
        ],
      },
      {
        text: "I've news from Knut about the mountain bandits.",
        nextNodeId: "mountain-progress",
        requirements: [
          { kind: "quest-status", questId: noSafeHaven.id, status: "active" },
        ],
      },
      {
        text: "How have the roads been since the bandits fell?",
        nextNodeId: "mountain-afterwards",
        requirements: [questComplete(noSafeHaven)],
      },
      { text: "I had another question.", nextNodeId: "greeting" },
      { text: "I'll leave you to your duties.", nextNodeId: "farewell" },
    ],
  },

  "honour-offer": {
    text:
      "The outlaws are getting bolder. A merchant was turned back at the edge of Goldvale, and " +
      "now farmers are afraid to bring their goods to market. My people are stretched thin. " +
      "We need to protect those who cannot protect themselves before we march on the camp.",
    choices: [
      { text: "What does the watch need?", nextNodeId: "honour-request" },
      {
        text: "Why not deal with the outlaws straight away?",
        nextNodeId: "honour-reasons",
      },
      { text: "I have other matters to attend to.", nextNodeId: "farewell" },
    ],
  },

  "honour-reasons": {
    text:
      "An empty watchpost is an invitation to thieves. If I send my men out with blunt blades " +
      "and empty bellies, who will guard the farms? A little work here may spare us a much " +
      "greater loss later.",
    choices: [
      {
        text: "Then let's make sure the watch is ready.",
        nextNodeId: "honour-request",
      },
      { text: "I'll return when I can help.", nextNodeId: "farewell" },
    ],
  },

  "honour-request": {
    text:
      "Bring me ten brass long swords and fifty loaves of bread for the watch, and twenty-five " +
      "birch planks to mend the battered gates and barricades. Once everything is in place, " +
      "I want you to defeat a hundred outlaws at their encampment. Leave their leader for now.",
    choices: [
      {
        text: "I'll gather what the watch needs.",
        nextNodeId: "honour-agreed",
        requirements: questStartRequirements(honourAmongThieves),
        effects: [{ kind: "start-quest", questId: honourAmongThieves.id }],
      },
      {
        text: "I'll need to make some preparations first.",
        nextNodeId: "farewell",
      },
    ],
  },

  "honour-agreed": {
    text:
      "Good. You can turn in the arms and food separately from the timber. Supplies stored " +
      "at the bank will do just as well as those you carry. Torsten knows the forge, and Edda " +
      "can point you towards the lumber you need.",
    choices: [
      { text: "Let's discuss the supplies.", nextNodeId: "honour-progress" },
      { text: "I'll get to work.", nextNodeId: "farewell" },
    ],
  },

  "honour-progress": {
    text: "How fares the work against the outlaws?",
    choices: [
      {
        text: "Remind me what supplies we need.",
        nextNodeId: "honour-preparations",
        requirements: [
          {
            kind: "quest-stage",
            questId: honourAmongThieves.id,
            stageId: "preparations",
          },
        ],
      },
      {
        text: "Here are the ten swords and fifty loaves.",
        nextNodeId: "honour-supplies-delivered",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: honourAmongThieves.id,
            objectiveId: "supplies",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: honourAmongThieves.id,
            objectiveId: "supplies",
          },
        ],
      },
      {
        text: "I've brought the twenty-five birch planks.",
        nextNodeId: "honour-repairs-delivered",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: honourAmongThieves.id,
            objectiveId: "repairs",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: honourAmongThieves.id,
            objectiveId: "repairs",
          },
        ],
      },
      {
        text: "The watch is supplied. Where do I find the outlaws?",
        nextNodeId: "honour-camp",
        requirements: [
          {
            kind: "quest-stage",
            questId: honourAmongThieves.id,
            stageId: "camp",
          },
        ],
      },
      {
        text: "I've defeated a hundred outlaws at the camp.",
        nextNodeId: "honour-settled",
        requirements: [{ kind: "quest-ready", questId: honourAmongThieves.id }],
        effects: [{ kind: "complete-quest", questId: honourAmongThieves.id }],
      },
      { text: "I'll get back to it.", nextNodeId: "farewell" },
      { text: "There was something else.", nextNodeId: "watch-business" },
    ],
  },

  "honour-preparations": {
    text:
      "Ten brass long swords, fifty loaves of bread and twenty-five birch planks altogether. " +
      "I'll take the swords and bread as one delivery, and the planks as another. " +
      "Finish any delivery still outstanding before going after the camp.",
    choices: [
      { text: "About those deliveries...", nextNodeId: "honour-progress" },
      { text: "I'll return with the rest.", nextNodeId: "farewell" },
    ],
  },

  "honour-supplies-delivered": {
    text:
      "A sound brass blade is worth far more to the watch than a broken one. " +
      "And no watchman should go hungry on his feet. I'll see that these are put to use.",
    choices: [
      { text: "What remains to be done?", nextNodeId: "honour-progress" },
      { text: "I'll leave you to it.", nextNodeId: "farewell" },
    ],
  },

  "honour-repairs-delivered": {
    text:
      "That will keep our carpenter busy. The next time a farmer seeks shelter behind these " +
      "gates, I'd like to know they will hold. Thank you.",
    choices: [
      { text: "What remains to be done?", nextNodeId: "honour-progress" },
      { text: "I'll leave you to it.", nextNodeId: "farewell" },
    ],
  },

  "honour-camp": {
    text:
      "The Outlaw encampment here in Goldvale. A hundred of the ordinary outlaws should put " +
      "an end to their raids for a while. With the watch properly supplied, we can keep " +
      "the roads open while you're away.",
    choices: [
      {
        text: "I'll report back when the work is done.",
        nextNodeId: "farewell",
      },
      { text: "About the preparations...", nextNodeId: "honour-progress" },
    ],
  },

  "honour-settled": {
    text:
      "The merchants are coming through again. A few have even brought us bread instead of " +
      "complaints. You've earned the gratitude of the watch. But I've been thinking about " +
      "how quickly those outlaws found arms and provisions. Someone has been keeping them supplied.",
    choices: [
      {
        text: "Perhaps we should find out who.",
        nextNodeId: "serpent-offer",
        requirements: questStartRequirements(theSerpentsHead),
      },
      { text: "I'm glad the people have some peace.", nextNodeId: "farewell" },
    ],
  },

  "serpent-offer": {
    text:
      "Their camp may be weakened, but its leader is still at large. If another band gathers " +
      "under him, everything we've done will be undone. I want to know who is paying for his " +
      "men and where their supplies come from.",
    choices: [
      { text: "How can we find out?", nextNodeId: "serpent-request" },
      {
        text: "Would bringing down the leader not be enough?",
        nextNodeId: "serpent-reasons",
      },
      { text: "I'll return another time.", nextNodeId: "farewell" },
    ],
  },

  "serpent-reasons": {
    text:
      "A serpent can lose its head, but a purse full of coin can buy another band of thieves. " +
      "Find something among his belongings that tells us who is behind him. That may buy " +
      "the valley more than a few quiet weeks.",
    choices: [
      {
        text: "I'll help find the truth behind the raids.",
        nextNodeId: "serpent-request",
      },
      { text: "Give me some time to think.", nextNodeId: "farewell" },
    ],
  },

  "serpent-request": {
    text:
      "First, bring me twenty-five cowhides, twenty brass ingots and thirty loaves of bilberry " +
      "bread. We'll repair the patrols' equipment and send them out with decent provisions. " +
      "Then seek the Outlaw Leader at the encampment. Look for any written orders he carries.",
    choices: [
      {
        text: "The watch will have its supplies, and I'll find his orders.",
        nextNodeId: "serpent-agreed",
        requirements: questStartRequirements(theSerpentsHead),
        effects: [{ kind: "start-quest", questId: theSerpentsHead.id }],
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },

  "serpent-agreed": {
    text:
      "The hides and metal will help us mend what was damaged in the last raid. " +
      "Bring everything here before you head to the camp.",
    choices: [
      {
        text: "Let's discuss the patrol's supplies.",
        nextNodeId: "serpent-progress",
      },
      { text: "You can count on me.", nextNodeId: "farewell" },
    ],
  },

  "serpent-progress": {
    text: "Have you made any progress towards finding the leader's orders?",
    choices: [
      {
        text: "What do the patrols still need?",
        nextNodeId: "serpent-supplies",
        requirements: [
          {
            kind: "quest-stage",
            questId: theSerpentsHead.id,
            stageId: "preparing",
          },
        ],
      },
      {
        text: "I've brought the cowhides, brass ingots and bilberry bread.",
        nextNodeId: "serpent-patrol-ready",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: theSerpentsHead.id,
            objectiveId: "prepare",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: theSerpentsHead.id,
            objectiveId: "prepare",
          },
        ],
      },
      {
        text: "What should I look for on the outlaw leader?",
        nextNodeId: "serpent-dispatch",
        requirements: [
          {
            kind: "quest-stage",
            questId: theSerpentsHead.id,
            stageId: "dispatch",
          },
        ],
      },
      {
        text: "I've recovered a sealed dispatch from the leader.",
        nextNodeId: "serpent-settled",
        requirements: [{ kind: "quest-ready", questId: theSerpentsHead.id }],
        effects: [{ kind: "complete-quest", questId: theSerpentsHead.id }],
      },
      { text: "I'll return when I have news.", nextNodeId: "farewell" },
      { text: "There was something else.", nextNodeId: "watch-business" },
    ],
  },

  "serpent-supplies": {
    text:
      "Twenty-five cowhides, twenty brass ingots and thirty bilberry breads. " +
      "Bring them all here, and I'll see the patrols are made ready.",
    choices: [
      { text: "About the supplies...", nextNodeId: "serpent-progress" },
      { text: "I'll get to work.", nextNodeId: "farewell" },
    ],
  },

  "serpent-patrol-ready": {
    text:
      "You've done us a good turn. The men can look after the roads now. It's time you " +
      "sought out the leader himself.",
    choices: [
      { text: "What should I be looking for?", nextNodeId: "serpent-dispatch" },
      { text: "I'll head to the camp.", nextNodeId: "farewell" },
    ],
  },

  "serpent-dispatch": {
    text:
      "Search the Outlaw Leader for a sealed dispatch. Keep looking until you find it; " +
      "an ordinary outlaw's purse won't tell me who has been supplying the camp. " +
      "Bring the dispatch back to Eldenvik.",
    choices: [
      { text: "I'll bring it back unopened.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "serpent-progress" },
    ],
  },

  "serpent-settled": {
    text:
      "A coastal seal, and instructions about a shipment headed inland. So the camp was " +
      "only one link in a larger chain. Take Serpent's Bane with my thanks. As for this " +
      "dispatch, there's an old friend of mine in Westshore who will know what to make of it.",
    choices: [
      { text: "Who should I speak to?", nextNodeId: "westshore-referral" },
      { text: "I'll keep the blade ready.", nextNodeId: "farewell" },
    ],
  },

  "westshore-referral": {
    text:
      "Knut commands the watch in Skjoldvik, on the coast of Westshore. Tell him the outlaws " +
      "were receiving shipments marked with a coastal seal. He and I served together once. " +
      "He'll know that I wouldn't send word unless it mattered.",
    choices: [
      { text: "I'll find Knut in Skjoldvik.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "watch-business" },
    ],
  },

  "mountain-progress": {
    text: "What's the news of our work in the mountains?",
    choices: [
      {
        text: "Knut traced the raiders' cargo to a mine in Ironridge.",
        nextNodeId: "mountain-council",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: noSafeHaven.id,
            objectiveId: "next-steps",
          },
        ],
      },
      {
        text: "What do your men need for the expedition?",
        nextNodeId: "mountain-supplies",
        requirements: [
          {
            kind: "quest-stage",
            questId: noSafeHaven.id,
            stageId: "getting-ready",
          },
        ],
      },
      {
        text: "I've brought the stew, steel ingots and arrows for the expedition.",
        nextNodeId: "mountain-supplies-delivered",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: noSafeHaven.id,
            objectiveId: "preparing",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: noSafeHaven.id,
            objectiveId: "preparing",
          },
        ],
      },
      {
        text: "Where are we to confront the bandits?",
        nextNodeId: "mountain-first-attack",
        requirements: [
          {
            kind: "quest-stage",
            questId: noSafeHaven.id,
            stageId: "first-attack",
          },
        ],
      },
      {
        text: "The first assault is over. What provisions do you need?",
        nextNodeId: "mountain-resupply",
        requirements: [
          {
            kind: "quest-stage",
            questId: noSafeHaven.id,
            stageId: "resupplying",
          },
        ],
      },
      {
        text: "Here are the additional hundred stews and twenty-five steel ingots.",
        nextNodeId: "mountain-resupplied",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: noSafeHaven.id,
            objectiveId: "reprovision",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: noSafeHaven.id,
            objectiveId: "reprovision",
          },
        ],
      },
      {
        text: "Are we ready to finish the campaign?",
        nextNodeId: "mountain-final",
        requirements: [
          {
            kind: "quest-stage",
            questId: noSafeHaven.id,
            stageId: "final-push",
          },
        ],
      },
      {
        text: "The remaining bandits at Broken Pick Mine have fallen.",
        nextNodeId: "mountain-settled",
        requirements: [{ kind: "quest-ready", questId: noSafeHaven.id }],
        effects: [{ kind: "complete-quest", questId: noSafeHaven.id }],
      },
      { text: "I'll return when I have more news.", nextNodeId: "farewell" },
    ],
  },

  "mountain-council": {
    text:
      "Broken Pick Mine, near Sindergard? That's far from the coast, but the mountain roads " +
      "lead in both directions. If stolen goods were being held there, it explains how " +
      "the outlaws kept themselves armed. We must break their stronghold, not just their " +
      "scattered bands.",
    choices: [
      {
        text: "Let's prepare an expedition to the mine.",
        nextNodeId: "mountain-supplies",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: noSafeHaven.id,
            objectiveId: "next-steps",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: noSafeHaven.id,
            objectiveId: "next-steps",
          },
        ],
      },
      {
        text: "I'll need time before we make our move.",
        nextNodeId: "farewell",
      },
    ],
  },

  "mountain-supplies": {
    text:
      "This will be a longer campaign than the one in Goldvale. We'll need two hundred portions " +
      "of beef stew, fifty steel ingots for repairs and five hundred steel arrows. Bring all " +
      "of those to me before you set out for Ironridge.",
    choices: [
      {
        text: "About the expedition's supplies...",
        nextNodeId: "mountain-progress",
      },
      { text: "I'll gather them.", nextNodeId: "farewell" },
    ],
  },

  "mountain-supplies-delivered": {
    text:
      "Excellent work. We have enough to keep the men fed and their equipment in service. " +
      "The watch can cover the roads while you confront the bandits at their hideout.",
    choices: [
      { text: "Tell me where to go.", nextNodeId: "mountain-first-attack" },
      { text: "I'll make my way there.", nextNodeId: "farewell" },
    ],
  },

  "mountain-first-attack": {
    text:
      "Broken Pick Mine near Sindergard in Ironridge. Defeat two hundred and fifty mountain " +
      "bandits, then return to me. We'll need to replenish our supplies before we can " +
      "finish the campaign.",
    choices: [
      {
        text: "I'll return when the first assault is over.",
        nextNodeId: "farewell",
      },
      { text: "I had another question.", nextNodeId: "mountain-progress" },
    ],
  },

  "mountain-resupply": {
    text:
      "The first assault has cost them dearly, but there's still resistance at the mine. " +
      "Bring me another hundred portions of beef stew and twenty-five steel ingots. " +
      "I won't ask the watch to see this through with empty stores and worn equipment.",
    choices: [
      {
        text: "About the additional supplies...",
        nextNodeId: "mountain-progress",
      },
      { text: "I'll replenish our stores.", nextNodeId: "farewell" },
    ],
  },

  "mountain-resupplied": {
    text:
      "That should see us through. The people of Ironridge have endured these thieves " +
      "long enough. Let's make this the last time the mine serves as their refuge.",
    choices: [
      { text: "What remains to be done?", nextNodeId: "mountain-final" },
      { text: "I'll finish what we started.", nextNodeId: "farewell" },
    ],
  },

  "mountain-final": {
    text:
      "Return to Broken Pick Mine and defeat another hundred mountain bandits. With " +
      "their strength broken, the watch can keep the trade routes clear. Come back " +
      "to Eldenvik when the work is done.",
    choices: [
      { text: "There will be no safe haven for them.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "mountain-progress" },
    ],
  },

  "mountain-settled": {
    text:
      "From a frightened farmer in Goldvale to the roads of Ironridge and the harbours of " +
      "Westshore. It's a rare thing to see a promise carried so far. The watch has a mark " +
      "of honour for those who defend the people of these lands. Wear this ring, the Shield " +
      "of the Watch, and know that you have earned it.",
    choices: [
      {
        text: "It was an honour to serve alongside the watch.",
        nextNodeId: "mountain-afterwards",
      },
      { text: "May the roads stay peaceful.", nextNodeId: "farewell" },
    ],
  },

  "mountain-afterwards": {
    text:
      "The merchants still have quarrels, and the farmers still complain about the weather. " +
      "But at least a traveller can reach the next hearth without paying tribute to thieves. " +
      "That's more than I could have hoped for when we first spoke.",
    choices: [
      {
        text: "I'll keep an eye on the roads wherever I go.",
        nextNodeId: "farewell",
      },
      { text: "I had another question.", nextNodeId: "watch-business" },
    ],
  },
} satisfies DialogueDefinition["nodes"];
