import type { DialogueDefinition } from "@glodvaka/domain";
import {
  questComplete,
  questStartRequirements,
} from "../../../quests/quest-start-requirements";
import { theSerpentsHead } from "../../../quests/thieves-and-robbers/002-the-serpents-head";
import { theGatheringStorm } from "../../../quests/thieves-and-robbers/003-the-gathering-storm";
import { noSafeHaven } from "../../../quests/thieves-and-robbers/004-no-safe-haven";
import { unrestlessDialogueNodes } from "./the-unrestless";

export const knutDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The raiders are bold, but boldness is not the same as courage.",
      choices: [
        { text: "Have you served elsewhere?", nextNodeId: "conversation" },
        {
          text: "Ragnar sent me from Goldvale with news of a sealed dispatch.",
          nextNodeId: "storm-offer",
          requirements: [
            questComplete(theSerpentsHead),
            {
              kind: "quest-status",
              questId: theGatheringStorm.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "About the raids along the coast...",
          nextNodeId: "storm-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: theGatheringStorm.id,
              status: "active",
            },
          ],
        },
        {
          text: "Have you learned anything else from the manifest?",
          nextNodeId: "haven-offer",
          requirements: [
            questComplete(theGatheringStorm),
            {
              kind: "quest-status",
              questId: noSafeHaven.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "About the bandits in Ironridge...",
          nextNodeId: "haven-advice",
          requirements: [
            { kind: "quest-status", questId: noSafeHaven.id, status: "active" },
          ],
        },
        {
          text: "Ragnar and I have dealt with the bandits at Broken Pick Mine.",
          nextNodeId: "haven-afterwards",
          requirements: [questComplete(noSafeHaven)],
        },
        {
          text: "Sigrun described the drowned warriors and seers.",
          nextNodeId: "drowned-duty",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Ragnar and I once shared a watch in Goldvale. He took the inland roads, while I came here to " +
        "keep an eye on the coast. We used to argue about which was worse, a night in the rain " +
        "or a night in the snow. Neither of us ever won that argument.",
      choices: [
        { text: "I had something else to discuss.", nextNodeId: "greeting" },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Keep your eyes on the road.",
      choices: [],
    },

    "storm-offer": {
      text:
        "Ragnar, eh? He never sent word unless it was worth hearing. Cargo has been going missing here, " +
        "and the raiders seem to know exactly when it ought to arrive. If that seal marks " +
        "goods destined for the outlaws inland, our problems may be one and the same.",
      choices: [
        {
          text: "Then we should put a stop to these shipments.",
          nextNodeId: "storm-request",
        },
        {
          text: "How do you intend to defend the coast?",
          nextNodeId: "storm-reasons",
        },
        { text: "I'll return when I can help.", nextNodeId: "farewell" },
      ],
    },

    "storm-reasons": {
      text:
        "We have sailors willing to stand watch and fishermen willing to take up arms, " +
        "but willingness won't put a shield in a man's hand. We must supply the settlement " +
        "before we take the fight to the landing parties.",
      choices: [
        {
          text: "Tell me what needs to be gathered.",
          nextNodeId: "storm-request",
        },
        { text: "I'll think on it.", nextNodeId: "farewell" },
      ],
    },

    "storm-request": {
      text:
        "I need twenty-five iron short swords, fifteen reinforced oak shields, five hundred iron " +
        "arrows and a hundred bowls of coastal fish soup. Once the watch is armed and fed, " +
        "we can move against the raiders at Raider's Landing near Havngard. After that, " +
        "we'll find where the stolen cargo is being sent.",
      choices: [
        {
          text: "I can supply the watch and take the fight to the raiders.",
          nextNodeId: "storm-agreed",
          requirements: questStartRequirements(theGatheringStorm),
          effects: [{ kind: "start-quest", questId: theGatheringStorm.id }],
        },
        {
          text: "What should I learn before taking on this work?",
          nextNodeId: "storm-readiness",
        },
        { text: "I'll come back when I'm prepared.", nextNodeId: "farewell" },
      ],
    },

    "storm-readiness": {
      text:
        "You'll want to be comfortable working iron and shaping oak, both at the forge and " +
        "the woodworking bench. Practise gathering the timber and ore yourself, and make " +
        "sure you know how to fish, forage and cook a good meal. I need someone who can " +
        "keep an entire watch supplied, not just swing a sword.",
      choices: [
        { text: "I'll hone those trades.", nextNodeId: "farewell" },
        { text: "Let's go over what you need.", nextNodeId: "storm-request" },
      ],
    },

    "storm-agreed": {
      text:
        "Good. Deliver all four kinds of supplies to me here in Skjoldvik. Goods you've " +
        "set aside in the bank will do; don't carry a whole armoury on your back. " +
        "By the time you leave for the landing, the watch will be ready.",
      choices: [
        { text: "About our preparations...", nextNodeId: "storm-progress" },
        { text: "I'll get to work.", nextNodeId: "farewell" },
      ],
    },

    "storm-progress": {
      text: "What news of our work against the raiders?",
      choices: [
        {
          text: "Remind me what supplies the watch needs.",
          nextNodeId: "storm-supplies",
          requirements: [
            {
              kind: "quest-stage",
              questId: theGatheringStorm.id,
              stageId: "prepare",
            },
          ],
        },
        {
          text: "I've brought the swords, shields, arrows and soup.",
          nextNodeId: "storm-supplies-delivered",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: theGatheringStorm.id,
              objectiveId: "preparing",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: theGatheringStorm.id,
              objectiveId: "preparing",
            },
          ],
        },
        {
          text: "Which raiders do we need to deal with first?",
          nextNodeId: "storm-landing",
          requirements: [
            {
              kind: "quest-stage",
              questId: theGatheringStorm.id,
              stageId: "landing",
            },
          ],
        },
        {
          text: "The landing parties have fallen. What about their captains?",
          nextNodeId: "storm-manifest",
          requirements: [
            {
              kind: "quest-stage",
              questId: theGatheringStorm.id,
              stageId: "manifest",
            },
          ],
        },
        {
          text: "The captains have fallen, and I've recovered their cargo manifest.",
          nextNodeId: "storm-settled",
          requirements: [
            {
              kind: "quest-ready",
              questId: theGatheringStorm.id,
            },
          ],
          effects: [{ kind: "complete-quest", questId: theGatheringStorm.id }],
        },
        { text: "I'll get back to it.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "greeting" },
      ],
    },

    "storm-supplies": {
      text:
        "Twenty-five iron short swords, fifteen reinforced oak shields, five hundred iron " +
        "arrows and a hundred portions of coastal fish soup. Bring them here together. " +
        "A well-fed watchman with a good shield is worth his weight in silver.",
      choices: [
        { text: "About those supplies...", nextNodeId: "storm-progress" },
        { text: "I'll return with the rest.", nextNodeId: "farewell" },
      ],
    },

    "storm-supplies-delivered": {
      text:
        "Now there's a sight for sore eyes. The archers will have arrows to spare, and " +
        "the watch won't have to choose between a shield and a hot meal. It's time " +
        "to confront the raiders.",
      choices: [
        { text: "Where should I go?", nextNodeId: "storm-landing" },
        { text: "I'll make my way there.", nextNodeId: "farewell" },
      ],
    },

    "storm-landing": {
      text:
        "Raider's Landing, near Havngard. Defeat a hundred coastal raiders and sixty raider " +
        "archers. Once both groups have been dealt with, you can turn your attention " +
        "to their captains.",
      choices: [
        { text: "I'll see it done.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "storm-progress" },
      ],
    },

    "storm-manifest": {
      text:
        "The captains are the ones keeping these men together. Defeat twenty of them " +
        "and recover their cargo manifest. You'll need both the captains dealt with " +
        "and the manifest in your possession before I can consider our work finished. " +
        "Keep looking if the paper hasn't turned up yet.",
      choices: [
        { text: "I'll bring it back to Skjoldvik.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "storm-progress" },
      ],
    },

    "storm-settled": {
      text:
        "Look here. They've crossed out the coastal destinations, but the same payment marks " +
        "appear alongside shipments bound for Ironridge. And here, Broken Pick Mine. " +
        "That isn't a merchant's warehouse. Ragnar was right: we've cut off the coast, " +
        "but we may have found where the stolen goods were being held.",
      choices: [
        {
          text: "What should we do about the mine?",
          nextNodeId: "haven-offer",
          requirements: [
            questComplete(theGatheringStorm),
            {
              kind: "quest-status",
              questId: noSafeHaven.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "The coast should be safer now, at least.",
          nextNodeId: "farewell",
        },
      ],
    },

    "haven-offer": {
      text:
        "Broken Pick Mine lies near Sindergard in Ironridge. If the manifest is right, " +
        "the bandits there were receiving goods from the coast and supplying the outlaws " +
        "in Goldvale. Ragnar knows the inland roads far better than I do. He should hear " +
        "what we've found before we take this any further.",
      choices: [
        {
          text: "I'll return to Ragnar and help him bring this to an end.",
          nextNodeId: "haven-agreed",
          requirements: questStartRequirements(noSafeHaven),
          effects: [{ kind: "start-quest", questId: noSafeHaven.id }],
        },
        {
          text: "How should I prepare for a campaign that far inland?",
          nextNodeId: "haven-readiness",
        },
        { text: "I'll need some time before leaving.", nextNodeId: "farewell" },
      ],
    },

    "haven-readiness": {
      text:
        "The men will need better equipment than we could spare here. Learn to work steel, " +
        "shape the materials for finer arrows, and gather the ore and other provisions " +
        "a long expedition requires. When you're confident in those trades, return to me.",
      choices: [
        { text: "I'll prepare myself.", nextNodeId: "farewell" },
        { text: "Tell me again what we found.", nextNodeId: "haven-offer" },
      ],
    },

    "haven-agreed": {
      text:
        "Find Ragnar in Eldenvik. Tell him the manifest points to Broken Pick Mine near " +
        "Sindergard. He'll know what men and supplies the inland campaign will need. " +
        "I have my watch to look after here, but you've my gratitude and Ragnar's trust.",
      choices: [
        { text: "I'll speak to Ragnar.", nextNodeId: "farewell" },
        { text: "Before I leave...", nextNodeId: "greeting" },
      ],
    },

    "haven-advice": {
      text:
        "Ragnar in Eldenvik is overseeing the inland expedition. If you've not yet spoken " +
        "with him, tell him about the mine named in the manifest. Otherwise follow his " +
        "instructions and report your progress to him.",
      choices: [
        { text: "I'll keep Ragnar informed.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "greeting" },
      ],
    },

    "haven-afterwards": {
      text:
        "So the old watch has its roads back, and we have our coast. You've done more " +
        "for the people of these lands than most would dare attempt. Next time you see " +
        "Ragnar, tell him he still owes me a drink.",
      choices: [
        { text: "I'll be sure to remember that.", nextNodeId: "farewell" },
      ],
    },
    ...unrestlessDialogueNodes,
  },
} satisfies DialogueDefinition;
