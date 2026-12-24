import type { DialogueDefinition } from "@glodvaka/domain";
import {
  questComplete,
  questStartRequirements,
} from "../../../quests/quest-start-requirements";
import { aShieldForTheRoad } from "../../../quests/tutorials/004-a-shield-for-the-road";
import { aFishermansTale } from "../../../quests/tutorials/005-a-fishermans-tale";
import { moreThanMorsel } from "../../../quests/tutorials/006-more-than-morsel";
import { troubleInThePasture } from "../../../quests/tutorials/007-trouble-in-the-pasture";

export const ragnarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "If you are heading beyond the farms, make sure your weapon is ready.",
      choices: [
        {
          text: "Torsten helped me make my equipment. Is there anything I can do for the watch?",
          nextNodeId: "ready-for-the-road",
          requirements: [
            questComplete(aShieldForTheRoad),
            {
              kind: "quest-status",
              questId: troubleInThePasture.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "Bjarne told me you might have work for a traveller.",
          nextNodeId: "ready-for-the-road",
          requirements: [
            questComplete(moreThanMorsel),
            {
              kind: "quest-status",
              questId: troubleInThePasture.id,
              status: "not-started",
            },
          ],
        },
        { text: "What threatens Goldvale?", nextNodeId: "conversation" },
        {
          text: "How should I prepare for a fight?",
          nextNodeId: "preparation",
        },
        {
          text: "Have the farms been quiet lately?",
          nextNodeId: "broken-fences",
          requirements: questStartRequirements(troubleInThePasture),
        },
        {
          text: "What did you want me to ask Gorm?",
          nextNodeId: "broken-fences-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "active",
            },
          ],
        },
        {
          text: "Gorm should have some peace now.",
          nextNodeId: "broken-fences-settled",
          requirements: [
            { kind: "quest-ready", questId: "trouble-in-the-pasture" },
          ],
        },
        {
          text: "Are the wolves still a concern?",
          nextNodeId: "daylight-wolves-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "active",
            },
          ],
        },
        {
          text: "I've dealt with the wolves and brought the fangs.",
          nextNodeId: "daylight-wolves-settled",
          requirements: [
            { kind: "quest-ready", questId: "wolves-at-the-gate" },
          ],
        },
        {
          text: "What should I look for at the camp?",
          nextNodeId: "outlaw-supplies-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "active",
            },
          ],
        },
        {
          text: "I've recovered the sealed dispatch.",
          nextNodeId: "outlaw-supplies-settled",
          requirements: [
            { kind: "quest-ready", questId: "honour-among-thieves" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Wolves trouble the roads, and outlaws prey on isolated travellers. Torsten can help you with " +
        "equipment before you set out.",
      choices: [
        {
          text: "Why are there outlaws in Goldvale?",
          nextNodeId: "road-watch",
        },
        { text: "Have you served outside Goldvale?", nextNodeId: "knut" },
        {
          text: "Is there trouble around the farms as well?",
          nextNodeId: "broken-fences",
          requirements: questStartRequirements(troubleInThePasture),
        },
        {
          text: "Has Gorm had any more trouble with the boars?",
          nextNodeId: "broken-fences-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        {
          text: "You mentioned the woods have been unsettled.",
          nextNodeId: "daylight-wolves",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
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
          text: "I still wonder what disturbed the wolves.",
          nextNodeId: "daylight-wolves-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    preparation: {
      text:
        "Start with an opponent you can handle. A good meal and suitable equipment are worth more than " +
        "bravado. If you spend all your food surviving a fight, consider training somewhere less " +
        "dangerous before returning.",
      choices: [
        {
          text: "Why are there outlaws in Goldvale?",
          nextNodeId: "road-watch",
        },
        { text: "Have you served outside Goldvale?", nextNodeId: "knut" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    "ready-for-the-road": {
      text:
        "I'm always in need of people who can look after themselves. A sound blade and sturdy armour " +
        "are only half of what keeps a traveller alive. You must also know how to feed yourself when " +
        "the road takes you far from a hearth. How are you fixed for both?",
      choices: [
        {
          text: "I've made my own gear and learned to prepare provisions. Have you any work for me?",
          nextNodeId: "broken-fences",
          requirements: questStartRequirements(troubleInThePasture),
        },
        {
          text: "I could use a more reliable supply of food.",
          nextNodeId: "preparing-provisions",
          requirements: [
            {
              kind: "quest-status",
              questId: aFishermansTale.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "I'm still learning how to fish with Leif.",
          nextNodeId: "preparing-provisions",
          requirements: [
            {
              kind: "quest-status",
              questId: aFishermansTale.id,
              status: "active",
            },
          ],
        },
        {
          text: "I can catch and cook fish, but not much else.",
          nextNodeId: "better-provisions",
          requirements: [
            questComplete(aFishermansTale),
            {
              kind: "quest-status",
              questId: moreThanMorsel.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "I'm still working on Bjarne's recipe.",
          nextNodeId: "better-provisions",
          requirements: [
            {
              kind: "quest-status",
              questId: moreThanMorsel.id,
              status: "active",
            },
          ],
        },
        {
          text: "I can feed myself, but I need proper equipment.",
          nextNodeId: "preparing-equipment",
          requirements: [
            {
              kind: "quest-status",
              questId: aShieldForTheRoad.id,
              status: "not-started",
            },
          ],
        },
        {
          text: "I'm still working on my armour.",
          nextNodeId: "preparing-equipment",
          requirements: [
            {
              kind: "quest-status",
              questId: aShieldForTheRoad.id,
              status: "active",
            },
          ],
        },
        { text: "I'll make sure I'm prepared.", nextNodeId: "farewell" },
      ],
    },

    "preparing-provisions": {
      text:
        "Leif fishes on the Elden River. Learn how to catch and cook your own supper from him. " +
        "A traveller who can feed themselves from a river won't go hungry the moment a merchant " +
        "is out of reach.",
      choices: [
        { text: "I'll speak with Leif.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "ready-for-the-road" },
      ],
    },

    "better-provisions": {
      text:
        "Then speak with Bjarne here in Eldenvik. He's spent more nights on the road than most of " +
        "my watchmen, and he knows how to make a proper meal from what the land provides. Just don't " +
        "ask how big the fish was in his last story.",
      choices: [
        { text: "I'll learn what I can from him.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "ready-for-the-road" },
      ],
    },

    "preparing-equipment": {
      text:
        "Torsten at the Riverbend forge can show you how to make a blade and armour you can trust. " +
        "If you still need to learn how to make your own tools, speak to Eirikr in Oakridge first. " +
        "Come back when you're prepared; the watch can wait.",
      choices: [
        { text: "I'll get my equipment ready.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "ready-for-the-road" },
      ],
    },

    "road-watch": {
      text:
        "Not all of them were born thieves. Some came here looking for work, others looking to escape " +
        "old quarrels. Whatever brought them here, threatening the farmers is something I cannot " +
        "overlook.",
      choices: [
        { text: "Have you served outside Goldvale?", nextNodeId: "knut" },
        {
          text: "Do the outlaws have someone helping them?",
          nextNodeId: "outlaw-supplies",
          requirements: [
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        {
          text: "Have you heard anything from Knut?",
          nextNodeId: "outlaw-supplies-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    knut: {
      text:
        "Knut and I once kept watch together near the coast. He could spot a sail before anyone else, " +
        "but somehow never saw his turn to clean the cooking pot. I hear he commands the shields at " +
        "Skjoldvik now.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    "broken-fences-bold": {
      text: "Don't go looking for danger before you know what you're dealing with. Gorm is at Sunfield Farm. Listen first, draw your weapon second.",
      choices: [
        {
          text: "Understood. I'll speak to him.",
          nextNodeId: "broken-fences-agreed",
          requirements: questStartRequirements(troubleInThePasture),
          effects: [{ kind: "start-quest", questId: troubleInThePasture.id }],
        },
        { text: "Let me prepare first.", nextNodeId: "farewell" },
      ],
    },

    "pasture-next": {
      text: "You've shown that you can look after yourself and help others. Go where the road takes you. Haldor here in Eldenvik might help with a larger pack if you find yourself running out of room.",
      choices: [{ text: "I'll keep that in mind.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Keep your wits about you out there.",
      choices: [],
    },

    "broken-fences": {
      text:
        "Gorm came to me this morning with mud halfway up his boots. Something had torn through the " +
        "edge of his field, and he was worried it would come back. I have watchmen covering the roads, " +
        "but not every fence in Goldvale.",
      choices: [
        {
          text: "Do you know what did it?",
          nextNodeId: "broken-fences-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "broken-fences-request": {
      text:
        "Not for certain. Go to Sunfield Farm and ask Gorm what he saw before you draw a weapon. If his" +
        " account points to the boars in Oakridge Woods, deal with twelve of them. I don't want you " +
        "chasing a rumour and leaving the actual problem behind.",
      choices: [
        {
          text: "I'll speak to Gorm first.",
          nextNodeId: "broken-fences-agreed",
          requirements: questStartRequirements(troubleInThePasture),
          effects: [{ kind: "start-quest", questId: troubleInThePasture.id }],
        },
        {
          text: "Finally, something more dangerous than a chicken.",
          nextNodeId: "broken-fences-bold",
        },
        {
          text: "I need to make some preparations first.",
          nextNodeId: "farewell",
        },
      ],
    },

    "broken-fences-agreed": {
      text:
        "Good. Listen to the farmer. He's spent more time around that field than any of my watchmen. " +
        "Once you know what happened, you can act on it.",
      choices: [],
    },

    "broken-fences-advice": {
      text:
        "Ask him about the damaged field. After he has told you what happened, go after the wild boars " +
        "in Oakridge Woods. Twelve should give him enough respite to repair the fence.",
      choices: [
        {
          text: "Where can I find Gorm?",
          nextNodeId: "broken-fences-report-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "trouble-in-the-pasture",
              stageId: "report",
            },
          ],
        },
        {
          text: "Gorm said it was the boars. Where do I look?",
          nextNodeId: "broken-fences-boars-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "trouble-in-the-pasture",
              stageId: "boars",
            },
          ],
        },
        {
          text: "Gorm should have some peace now.",
          nextNodeId: "broken-fences-settled",
          requirements: [
            { kind: "quest-ready", questId: "trouble-in-the-pasture" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "broken-fences-settled": {
      text:
        "You've given him time to mend the fence. Hungry animals aren't wicked, but a farmer can't " +
        "afford to lose his crop. Keep your eyes open, though. It isn't just the boars behaving " +
        "strangely lately.",
      choices: [
        {
          text: "What else have you noticed in the woods?",
          nextNodeId: "daylight-wolves",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        { text: "What should I do now?", nextNodeId: "pasture-next" },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "complete-quest", questId: "trouble-in-the-pasture" }],
    },

    "broken-fences-afterwards": {
      text:
        "He has had time to make repairs, at least. A quiet farm is a good day's work for the watch. I " +
        "wish every problem were that straightforward.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "daylight-wolves": {
      text:
        "The wolves. A few have been following the roads even in daylight. That isn't unheard of, but " +
        "the watch keeps hearing the same story from different travellers. I don't like patterns I " +
        "can't explain.",
      choices: [
        {
          text: "What can we do about them?",
          nextNodeId: "daylight-wolves-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "daylight-wolves-request": {
      text:
        "Go to Wolf Clearing and bring down twenty grey wolves. Bring me three of their fangs " +
        "afterwards; I want something to compare with the older accounts. If they're ordinary animals, " +
        "we can at least rule out one explanation.",
      choices: [
        {
          text: "I'll see what I can learn from the pack.",
          nextNodeId: "daylight-wolves-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "wolves-at-the-gate" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "daylight-wolves-agreed": {
      text:
        "Don't mistake a wolf for a chicken. Check your food and equipment before you leave, and turn " +
        "back if you're outmatched.",
      choices: [],
    },

    "daylight-wolves-advice": {
      text:
        "The watch is staying alert. Deal with twenty grey wolves at Wolf Clearing, then bring three " +
        "fangs. Fangs you've already stored in the bank will count, but I want the patrol done first.",
      choices: [
        {
          text: "I've dealt with the wolves and brought the fangs.",
          nextNodeId: "daylight-wolves-settled",
          requirements: [
            { kind: "quest-ready", questId: "wolves-at-the-gate" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "daylight-wolves-settled": {
      text:
        "Ordinary grey wolves, by the look of these. That's reassuring, though it doesn't explain their" +
        " boldness. Freydis keeps the watch in Frosthollow. If your road takes you north, tell her what" +
        " we've seen here.",
      choices: [
        {
          text: "Is there anything else putting the roads at risk?",
          nextNodeId: "outlaw-supplies",
          requirements: [
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
      onEnter: [{ kind: "complete-quest", questId: "wolves-at-the-gate" }],
    },

    "daylight-wolves-afterwards": {
      text:
        "So do I. It is worth comparing the stories from different regions before deciding there is one" +
        " cause behind them. Freydis might have heard more than I have.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "outlaw-supplies": {
      text:
        "Some of those men once worked honest trades. That makes it all the more troubling that they're" +
        " so well supplied. They're not just hungry travellers stealing a loaf. Someone seems to know " +
        "where to send provisions and when.",
      choices: [
        {
          text: "Could we find out who is supplying them?",
          nextNodeId: "outlaw-supplies-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "outlaw-supplies-questions": {
      text:
        "If I only replace one leader with another, the farmers gain a week of quiet at best. Find out " +
        "who is keeping these men fed and armed, and we may stand a chance of stopping the raids for " +
        "longer.",
      choices: [
        {
          text: "You're right. I'll look for the letter.",
          nextNodeId: "outlaw-supplies-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "outlaw-supplies-request": {
      text:
        "First break up the camp by defeating twenty-five outlaws. Once their leader has fewer men to " +
        "hide behind, look for a sealed dispatch among his belongings. Bring it to me unopened if you " +
        "can. A letter may tell us more than another empty camp.",
      choices: [
        {
          text: "I'll look for that dispatch.",
          nextNodeId: "outlaw-supplies-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "honour-among-thieves",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
          ],
        },
        {
          text: "Why not just arrest the leader?",
          nextNodeId: "outlaw-supplies-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "outlaw-supplies-agreed": {
      text:
        "Start with the men at the Outlaw Camp, then go after the leader. I need evidence about their " +
        "suppliers, not an impressive story about a fight.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "honour-among-thieves" }],
    },

    "outlaw-supplies-advice": {
      text:
        "A sealed dispatch, but their leader is the one likely to have it. Disrupt the camp first. " +
        "After that, keep looking until you've recovered the document and bring it here.",
      choices: [
        {
          text: "Which part of the camp should I deal with first?",
          nextNodeId: "outlaw-supplies-camp-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "honour-among-thieves",
              stageId: "camp",
            },
          ],
        },
        {
          text: "The camp is disrupted. Who has the letter?",
          nextNodeId: "outlaw-supplies-dispatch-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "honour-among-thieves",
              stageId: "dispatch",
            },
          ],
        },
        {
          text: "I've recovered the sealed dispatch.",
          nextNodeId: "outlaw-supplies-settled",
          requirements: [
            { kind: "quest-ready", questId: "honour-among-thieves" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "outlaw-supplies-settled": {
      text:
        "This seal means nothing to me, but I recognise the coast mentioned here. Knut in Skjoldvik " +
        "ought to hear about this. We once kept watch together; he'll know what to make of it. The camp" +
        " is only one part of the trouble.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "honour-among-thieves" }],
    },

    "outlaw-supplies-afterwards": {
      text:
        "Not yet. The road to Westshore is long, and I would rather a reliable person carried the news " +
        "than send it with the next stranger who happens to pass through.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "broken-fences-report-guidance": {
      text: "Sunfield Farm. Ask him about the damaged field before you start hunting anything.",
      choices: [
        { text: "I understand.", nextNodeId: "broken-fences-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "broken-fences-boars-guidance": {
      text:
        "Oakridge Woods. Deal with twelve wild boars there, then come back and tell me how the farm is " +
        "faring.",
      choices: [
        { text: "I understand.", nextNodeId: "broken-fences-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "outlaw-supplies-camp-guidance": {
      text:
        "The ordinary outlaws. Twenty-five should disrupt their camp. Do not spend all your supplies " +
        "trying to get to the leader before you have finished that work.",
      choices: [
        { text: "I understand.", nextNodeId: "outlaw-supplies-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "outlaw-supplies-dispatch-guidance": {
      text:
        "Look among the leader’s belongings. Bring me the sealed dispatch if it turns up; I need to see" +
        " who is providing them with supplies.",
      choices: [
        { text: "I understand.", nextNodeId: "outlaw-supplies-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
