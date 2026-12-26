import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { echoesOfTheFallen } from "../../../quests/the-unrestless/echoes-of-the-fallen";
import { forgottenRites } from "../../../quests/the-unrestless/forgotten-rites";
import { theDeadShallRest } from "../../../quests/the-unrestless/the-dead-shall-rest";
import { whatTheSeaKeeps } from "../../../quests/the-unrestless/what-the-sea-keeps";

export const vidarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text:
        "Forgive me. I was trying to decide whether these two markings were made by the same " +
        "hand. What brings you here?",
      choices: [
        {
          text: "Astrid told me about you.",
          nextNodeId: "astrid",
          requirements: [{ kind: "flag", flagId: "astrid-referred-vidar" }],
        },
        {
          text: "What are you studying?",
          nextNodeId: "study",
        },
        {
          text: "Have you heard about the restless dead?",
          nextNodeId: "unrestless",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        {
          text: "I will leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },
    astrid: {
      text:
        "Astrid remembers traditions that others have forgotten. Her stories about offerings at " +
        "the Old Barrow are especially interesting. She believes the dead have lost their rest; " +
        "I wonder what once held them there.",
      choices: [
        {
          text: "What happened at the Old Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "Do you believe in the old gods?",
          nextNodeId: "gods",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    study: {
      text:
        "Fragments, mostly. Some carry marks repeated on stones and objects from different " +
        "regions. I cannot yet tell whether they record words, names, promises or something " +
        "else entirely.",
      choices: [
        {
          text: "What do the runes mean?",
          nextNodeId: "runes",
        },
        {
          text: "Where were they found?",
          nextNodeId: "origins",
        },
        {
          text: "Do any of these markings come from the Old Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    barrow: {
      text:
        "The Old Barrow is ancient. Most of the graves were quiet until recently. We need to " +
        "distinguish what we know from what we merely fear.",
      choices: [
        {
          text: "What are draugar?",
          nextNodeId: "draugar",
        },
        {
          text: "Could I help investigate?",
          nextNodeId: "unrestless",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        {
          text: "What do the runes mean?",
          nextNodeId: "runes",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    draugar: {
      text:
        "The stories describe them as the dead who remain bound to the world. Some guard what " +
        "they once possessed; others seem drawn by a purpose we cannot understand. A story is " +
        "not proof, but it is a place to begin.",
      choices: [
        {
          text: "Is it safe to investigate?",
          nextNodeId: "danger",
        },
        {
          text: "Could the runes be involved?",
          nextNodeId: "runes",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    danger: {
      text:
        "No answer is worth your life. Ragnar can advise you about the dangers, and Torsten " +
        "about equipment. I am interested in understanding the barrow, not filling it with more " +
        "of the dead.",
      choices: [
        {
          text: "I would like to help investigate.",
          nextNodeId: "unrestless",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    runes: {
      text:
        "A single mark tells me little. Repeated patterns are more promising. I suspect our " +
        "ancestors knew something we have lost, but beware anyone who claims certainty before " +
        "the evidence is found.",
      choices: [
        {
          text: "Where were they found?",
          nextNodeId: "origins",
        },
        {
          text: "Can I help with the investigation?",
          nextNodeId: "unrestless",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    origins: {
      text:
        "Travellers speak of similar markings in distant regions, particularly around old " +
        "stones and forgotten places. I would like to compare those accounts with the fragments " +
        "recovered here in Goldvale.",
      choices: [
        {
          text: "Do you believe in the old gods?",
          nextNodeId: "gods",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    gods: {
      text:
        "Odin is said to have paid dearly for wisdom. Whether you accept that story as history " +
        "or as a lesson, it reminds us that knowledge rarely comes without a cost. I try to " +
        "ensure the cost is not paid by someone else.",
      choices: [
        {
          text: "Something to think about.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    unrestless: {
      text:
        "The dead should be left to their rest. Every account we can verify brings us a little " +
        "closer to understanding why they rise.",
      choices: [
        {
          text: "What about the recently buried?",
          nextNodeId: "dead-topic",
        },
        {
          text: "Have you learned more about the old rites?",
          nextNodeId: "rites-topic",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-dead-shall-rest",
              status: "completed",
            },
          ],
        },
        {
          text: "What of the ancient warriors?",
          nextNodeId: "echoes-topic",
          requirements: [
            {
              kind: "quest-status",
              questId: "forgotten-rites",
              status: "completed",
            },
          ],
        },
        {
          text: "Has word arrived from the coast?",
          nextNodeId: "sea-topic",
          requirements: [
            {
              kind: "quest-status",
              questId: "echoes-of-the-fallen",
              status: "completed",
            },
          ],
        },
        {
          text: "About the drowned and their runestone...",
          nextNodeId: "tide-topic",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    "dead-topic": {
      text:
        "There is a difference between old stories and people seeing their recently buried " +
        "relatives walking near the graves. We must treat this with care.",
      choices: [
        {
          text: "What can I do?",
          nextNodeId: "dead-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-dead-shall-rest",
              status: "not-started",
            },
          ],
        },
        {
          text: "How can I help with the repairs?",
          nextNodeId: "dead-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-dead-shall-rest",
              status: "active",
            },
          ],
        },
        {
          text: "What did the remains tell you?",
          nextNodeId: "dead-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-dead-shall-rest",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "dead-offer": {
      text:
        "I had thought grave robbers might be the cause. First, let us secure the crypts. Bring " +
        "one hundred birch planks and fifty brass ingots; I'll arrange the repairs with the " +
        "grave watcher. Then put a hundred of the wandering dead back to rest.",
      choices: [
        {
          text: "I'll see the crypts repaired.",
          nextNodeId: "dead-started",
          requirements: questStartRequirements(theDeadShallRest),
          effects: [{ kind: "start-quest", questId: "the-dead-shall-rest" }],
        },
        {
          text: "What are you hoping to find?",
          nextNodeId: "dead-reason",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "dead-reason": {
      text:
        "Marks on the seals, broken fittings, damaged burial cloth. If the graves were opened " +
        "after burial, some trace ought to remain. I would rather inspect the evidence than " +
        "accuse someone without cause.",
      choices: [
        {
          text: "Let's begin with the repairs.",
          nextNodeId: "dead-offer",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "dead-started": {
      text:
        "Thank you. Bring the timber and ingots here to Oakridge. We can make sure the crypts " +
        "are secure before you confront the dead.",
      choices: [
        {
          text: "About those materials...",
          nextNodeId: "dead-progress",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "dead-progress": {
      text:
        "We need the crypts repaired before disturbing the dead. Once the wandering zombies " +
        "have been dealt with, I'll need fifty bones and twenty-five cloth scraps to examine.",
      choices: [
        {
          text: "I've brought the planks and brass ingots.",
          nextNodeId: "dead-repaired",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "the-dead-shall-rest",
              objectiveId: "repairs",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "the-dead-shall-rest",
              objectiveId: "repairs",
            },
          ],
        },
        {
          text: "Where should I look for the zombies?",
          nextNodeId: "dead-hunt",
          requirements: [
            {
              kind: "quest-stage",
              questId: "the-dead-shall-rest",
              stageId: "back-to-rest",
            },
          ],
        },
        {
          text: "What remains do you need?",
          nextNodeId: "dead-evidence",
          requirements: [
            {
              kind: "quest-stage",
              questId: "the-dead-shall-rest",
              stageId: "investigate",
            },
          ],
        },
        {
          text: "Here are the bones and burial cloth.",
          nextNodeId: "dead-finished",
          requirements: [
            { kind: "quest-ready", questId: "the-dead-shall-rest" },
          ],
          effects: [{ kind: "complete-quest", questId: "the-dead-shall-rest" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "dead-repaired": {
      text:
        "These should be enough to secure the old doors and supports. Now we can deal with the " +
        "immediate threat. Go to the Old Barrow and put a hundred zombies back to rest. Be " +
        "respectful of the burial places.",
      choices: [
        {
          text: "I'll make for the barrow.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "dead-progress",
        },
      ],
    },
    "dead-hunt": {
      text:
        "The Old Barrow is the place to begin. Take care: the new dead are often slow, but they " +
        "are remarkably persistent. Keep any bones and scraps of burial cloth you recover.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "dead-progress",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "dead-evidence": {
      text:
        "Bring fifty bones and twenty-five cloth scraps. I'll inspect the cloth and remains for " +
        "signs that the graves were disturbed before the dead rose.",
      choices: [
        {
          text: "I've brought them for examination.",
          nextNodeId: "dead-finished",
          requirements: [
            { kind: "quest-ready", questId: "the-dead-shall-rest" },
          ],
          effects: [{ kind: "complete-quest", questId: "the-dead-shall-rest" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "dead-progress",
        },
      ],
    },
    "dead-finished": {
      text:
        "The doors were sound before the dead rose, and the burial cloth shows no signs of " +
        "having been cut open. I cannot find evidence of grave robbery. Perhaps something in " +
        "the funeral was omitted instead. Please take this Amulet of Quiet Rest. It is a small " +
        "keepsake for those who care for the dead.",
      choices: [
        {
          text: "Could the old burial rites explain this?",
          nextNodeId: "rites-topic",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "dead-after": {
      text:
        "I can find no evidence of grave robbers. The old rites are worth examining, if only to " +
        "rule them out.",
      choices: [
        {
          text: "What do we know about the rites?",
          nextNodeId: "rites-topic",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "rites-topic": {
      text:
        "A burial is more than the closing of a grave. Hrothgar remembers details that have " +
        "been forgotten in our written records.",
      choices: [
        {
          text: "How can we learn the ancient ceremony?",
          nextNodeId: "rites-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "forgotten-rites",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-dead-shall-rest",
              status: "completed",
            },
          ],
        },
        {
          text: "About the ceremony...",
          nextNodeId: "rites-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "forgotten-rites",
              status: "active",
            },
          ],
        },
        {
          text: "What did the ceremony establish?",
          nextNodeId: "rites-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "forgotten-rites",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "rites-offer": {
      text:
        "Speak to Hrothgar at the Old Barrow. Ask him how his family prepared the dead, what " +
        "herbs they used, and what words they spoke. We can compare his account with the " +
        "surviving records rather than relying on guesswork.",
      choices: [
        {
          text: "I'll ask Hrothgar about the rites.",
          nextNodeId: "rites-started",
          requirements: questStartRequirements(forgottenRites),
          effects: [{ kind: "start-quest", questId: "forgotten-rites" }],
        },
        {
          text: "Are you sure the ceremony was neglected?",
          nextNodeId: "rites-doubt",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "rites-doubt": {
      text:
        "Not at all. It is merely a possibility. If the rites were carried out properly, we " +
        "will have learned something just as important.",
      choices: [
        {
          text: "I'll speak to Hrothgar.",
          nextNodeId: "rites-offer",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "rites-started": {
      text:
        "Go gently among the graves. Hrothgar is their caretaker, not the cause of their " +
        "unrest.",
      choices: [
        {
          text: "I'll find him.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "rites-progress": {
      text:
        "First learn the ceremony from Hrothgar. Afterwards I will need fifty yarrow and ten " +
        "mugwort. We can prepare the offerings here and repeat the rite with a hundred bones.",
      choices: [
        {
          text: "I'll ask Hrothgar for his account.",
          nextNodeId: "farewell",
          requirements: [
            {
              kind: "quest-stage",
              questId: "forgotten-rites",
              stageId: "discover-ceremony",
            },
          ],
        },
        {
          text: "Here are the yarrow and mugwort.",
          nextNodeId: "rites-herbs",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "forgotten-rites",
              objectiveId: "herbs",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "forgotten-rites",
              objectiveId: "herbs",
            },
          ],
        },
        {
          text: "What is left to do?",
          nextNodeId: "rites-ceremony",
          requirements: [
            {
              kind: "quest-stage",
              questId: "forgotten-rites",
              stageId: "the-ceremony",
            },
          ],
        },
        {
          text: "I have brought the bones. Let us perform the rite.",
          nextNodeId: "rites-finished",
          requirements: [{ kind: "quest-ready", questId: "forgotten-rites" }],
          effects: [{ kind: "complete-quest", questId: "forgotten-rites" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "rites-herbs": {
      text:
        "Hrothgar's account matches the records: yarrow to lay beside the remains, mugwort for " +
        "the remembrance. We will prepare them as he described. Bring a hundred bones so the " +
        "wandering dead can receive the ceremony again.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "rites-progress",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "rites-ceremony": {
      text:
        "Let us lay the remains to rest and compare every part of the ceremony with the " +
        "records. We do not need to invent a new rite; we need to see whether the old one was " +
        "neglected.",
      choices: [
        {
          text: "Here are the bones. We can begin.",
          nextNodeId: "rites-finished",
          requirements: [{ kind: "quest-ready", questId: "forgotten-rites" }],
          effects: [{ kind: "complete-quest", questId: "forgotten-rites" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "rites-progress",
        },
      ],
    },
    "rites-finished": {
      text:
        "The rite was correct. Hrothgar's account agrees even with records from before his " +
        "grandmother's time, and nothing suggests the recent burials were incomplete. Worse " +
        "still, ancient warriors have begun to awaken. Whatever disturbs the dead seems to " +
        "reach beyond the most recent graves.",
      choices: [
        {
          text: "What can be done about the ancient warriors?",
          nextNodeId: "echoes-topic",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "rites-after": {
      text:
        "The burial customs were followed. We cannot explain the unrest by neglect alone, " +
        "especially when warriors buried centuries ago have risen as well.",
      choices: [
        {
          text: "Let's discuss the draugar.",
          nextNodeId: "echoes-topic",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "echoes-topic": {
      text:
        "The ancient dead are not like the zombies. Their weapons and habits suggest that some " +
        "part of their old lives remains with them.",
      choices: [
        {
          text: "How can we confront the draugar?",
          nextNodeId: "echoes-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "forgotten-rites",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "echoes-of-the-fallen",
              status: "not-started",
            },
          ],
        },
        {
          text: "How do we proceed with the hunt?",
          nextNodeId: "echoes-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "echoes-of-the-fallen",
              status: "active",
            },
          ],
        },
        {
          text: "What did the fragment tell you?",
          nextNodeId: "echoes-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "echoes-of-the-fallen",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "echoes-offer": {
      text:
        "Ask Ragnar to assemble the watch. They will need a hundred portions of cooked bear " +
        "meat, twenty iron short swords, twenty iron mail shirts and twenty iron mail leggings. " +
        "We cannot send poorly prepared men against warriors who may remember how to fight.",
      choices: [
        {
          text: "I'll supply Ragnar's men.",
          nextNodeId: "echoes-started",
          requirements: questStartRequirements(echoesOfTheFallen),
          effects: [{ kind: "start-quest", questId: "echoes-of-the-fallen" }],
        },
        {
          text: "Why do you need the warriors investigated?",
          nextNodeId: "echoes-reason",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "echoes-reason": {
      text:
        "Some ancient graves carry marks believed to keep their occupants at rest. If a draugr " +
        "carries a piece of its burial stone, bring it to me. A mark separated from its " +
        "original setting is less useful, but it may tell us why the rest was broken.",
      choices: [
        {
          text: "I'll prepare the watch first.",
          nextNodeId: "echoes-offer",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "echoes-started": {
      text:
        "Ragnar is in Eldenvik. Once the watch is supplied, confront the draugar at the Old " +
        "Barrow. I would like to see any fragment of a burial rune you find.",
      choices: [
        {
          text: "I'll speak to Ragnar.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "echoes-progress": {
      text:
        "Supply Ragnar before facing the draugar. Once he has the equipment, defeat two hundred " +
        "draugar and look for a fragment of a burial rune. If it has not appeared after the " +
        "hunt, continue searching.",
      choices: [
        {
          text: "I'll return to Ragnar.",
          nextNodeId: "farewell",
          requirements: [
            {
              kind: "quest-stage",
              questId: "echoes-of-the-fallen",
              stageId: "preparing-against-dead",
            },
          ],
        },
        {
          text: "What is so important about the fragment?",
          nextNodeId: "echoes-reason-active",
          requirements: [
            {
              kind: "quest-stage",
              questId: "echoes-of-the-fallen",
              stageId: "back-to-sleep",
            },
          ],
        },
        {
          text: "I've dealt with the draugar and recovered the fragment.",
          nextNodeId: "echoes-finished",
          requirements: [
            { kind: "quest-ready", questId: "echoes-of-the-fallen" },
          ],
          effects: [
            { kind: "complete-quest", questId: "echoes-of-the-fallen" },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "echoes-reason-active": {
      text:
        "Look for deliberately cut strokes on an old piece of burial stone. I want to compare " +
        "the markings to the records we recovered, especially where the surface has " +
        "deteriorated.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "echoes-progress",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "echoes-finished": {
      text:
        "These strokes were meant to protect the resting dead, according to the burial records. " +
        "Notice how their edges have crumbled while the surrounding stone remains sound. The " +
        "marks have deteriorated in a most peculiar fashion. I cannot explain it by years of " +
        "weather alone.",
      choices: [
        {
          text: "Have you heard of anything similar elsewhere?",
          nextNodeId: "sea-topic",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "echoes-after": {
      text:
        "The burial marks have deteriorated for reasons I cannot explain. Runa has been " +
        "collecting reports from Westshore; her accounts may give us something to compare.",
      choices: [
        {
          text: "What word has come from Westshore?",
          nextNodeId: "sea-topic",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "sea-topic": {
      text:
        "Word has arrived from Westshore. Fishermen speak of figures walking out of the " +
        "shallows near the Drowned Barrow. Some of those lost at sea would never have received " +
        "a burial at all.",
      choices: [
        {
          text: "Where should I begin?",
          nextNodeId: "sea-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "echoes-of-the-fallen",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "not-started",
            },
          ],
        },
        {
          text: "Who should I speak with on the coast?",
          nextNodeId: "sea-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "active",
            },
          ],
        },
        {
          text: "The survivors described the drowned.",
          nextNodeId: "tide-topic",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "sea-offer": {
      text:
        "Runa in Havngard collects accounts from sailors. See whether she has spoken to any " +
        "witnesses. The situation there may tell us if this disturbance reaches even those who " +
        "never lay within a grave.",
      choices: [
        {
          text: "I'll travel to Havngard and ask Runa.",
          nextNodeId: "sea-started",
          requirements: questStartRequirements(whatTheSeaKeeps),
          effects: [{ kind: "start-quest", questId: "what-the-sea-keeps" }],
        },
        {
          text: "Do you think it is the same affliction?",
          nextNodeId: "sea-doubt",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "sea-doubt": {
      text:
        "Perhaps, but the absence of a proper burial makes the question particularly " +
        "interesting. Bring back what people actually saw, not what they suppose must be true.",
      choices: [
        {
          text: "I'll speak with Runa.",
          nextNodeId: "sea-offer",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "sea-started": {
      text:
        "Thank you. Runa will know who has returned from the waters. If the settlements need " +
        "help, do what you can for them before pursuing my questions.",
      choices: [
        {
          text: "I'll head for Havngard.",
          nextNodeId: "farewell",
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "sea-advice": {
      text:
        "Runa in Havngard can direct you to those who witnessed the drowned. Help her restore " +
        "the disrupted shipments, then find the survivor near the Drowned Barrow.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "tide-topic": {
      text:
        "If some of the dead can direct others, that raises questions far beyond their burial. " +
        "Any unusual carved stone from the seers may help us understand what they have " +
        "retained.",
      choices: [
        {
          text: "Who is organising the coastal watch?",
          nextNodeId: "tide-knut",
          requirements: [
            {
              kind: "quest-status",
              questId: "what-the-sea-keeps",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "beneath-the-tide",
              status: "not-started",
            },
          ],
        },
        {
          text: "About the runestone...",
          nextNodeId: "tide-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-tide",
              status: "active",
            },
          ],
        },
        {
          text: "What will you do with the runestone?",
          nextNodeId: "tide-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "beneath-the-tide",
              status: "completed",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "tide-knut": {
      text:
        "Knut in Skjoldvik is the man to speak with. He knows the coast and has men to protect " +
        "the settlements. Work with him first, then bring anything marked back to me.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
        {
          text: "I'll return when I'm ready.",
          nextNodeId: "farewell",
        },
      ],
    },
    "tide-progress": {
      text:
        "Knut must have his supplies before the watch moves against the drowned. Once the " +
        "warriors and seers have been dealt with, bring me the Waterlogged Runestone.",
      choices: [
        {
          text: "I've recovered the Waterlogged Runestone.",
          nextNodeId: "tide-stone",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-tide",
              objectiveId: "runestone",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beneath-the-tide",
              objectiveId: "runestone",
            },
          ],
        },
        {
          text: "How do its markings compare to the burial rune?",
          nextNodeId: "tide-compared",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-tide",
              objectiveId: "findings",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beneath-the-tide",
              objectiveId: "findings",
            },
          ],
        },
        {
          text: "What is your conclusion?",
          nextNodeId: "tide-finished",
          requirements: [{ kind: "quest-ready", questId: "beneath-the-tide" }],
          effects: [{ kind: "complete-quest", questId: "beneath-the-tide" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    "tide-stone": {
      text:
        "Remarkable. The sea has softened some of the strokes, but these repeating marks are " +
        "very familiar. Let me set it beside the piece from the Old Barrow.",
      choices: [
        {
          text: "What do you see when you compare them?",
          nextNodeId: "tide-compared",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beneath-the-tide",
              objectiveId: "findings",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beneath-the-tide",
              objectiveId: "findings",
            },
          ],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "tide-progress",
        },
      ],
    },
    "tide-compared": {
      text:
        "Here, and here. The same arrangement of strokes, although the burial fragment is " +
        "damaged differently. The seers may have retained knowledge alongside their old habits. " +
        "I cannot yet decipher the marks.",
      choices: [
        {
          text: "Then we will need to learn what the runes mean.",
          nextNodeId: "tide-finished",
          requirements: [{ kind: "quest-ready", questId: "beneath-the-tide" }],
          effects: [{ kind: "complete-quest", questId: "beneath-the-tide" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "tide-progress",
        },
      ],
    },
    "tide-finished": {
      text:
        "For now the coast is safer, and we have two pieces of a much larger question. I shall " +
        "keep studying the markings and send word when I have something more than a guess. " +
        "You've given the living some peace, and the dead a measure of dignity. Thank you.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
        {
          text: "Until we meet again.",
          nextNodeId: "farewell",
        },
      ],
    },
    "tide-after": {
      text:
        "The markings on both stones remain undeciphered, but the resemblance is unmistakable. " +
        "I will not claim to understand them until I have evidence. If I learn more, you will " +
        "be among the first to know.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "unrestless",
        },
      ],
    },
    farewell: {
      text: "Keep asking questions, traveller. Especially when the answers seem obvious.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
