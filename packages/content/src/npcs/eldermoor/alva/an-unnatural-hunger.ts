import type { DialogueDefinition } from "@glodvaka/domain";
import { theTwistedWilds } from "../../../quests/an-unnatural-hunger/the-twisted-wilds";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const unnaturalHungerDialogueNodes = {
  "corruption-business": {
    text: "What have you discovered about the disturbance?",
    choices: [
      {
        text: "Yrsa sent me to speak with you.",
        nextNodeId: "roots-consult",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "beneath-the-roots",
            objectiveId: "consult",
          },
        ],
      },
      {
        text: "About our examination of the woodland...",
        nextNodeId: "roots-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-roots",
            status: "active",
          },
        ],
      },
      {
        text: "What can we do about the corrupted wolves?",
        nextNodeId: "wilds-offer",
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-roots",
            status: "completed",
          },
          {
            kind: "quest-status",
            questId: "the-twisted-wilds",
            status: "not-started",
          },
        ],
      },
      {
        text: "About the work in Duskgrove...",
        nextNodeId: "wilds-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: "the-twisted-wilds",
            status: "active",
          },
        ],
      },
      {
        text: "Have you learned more from the heart?",
        nextNodeId: "wilds-afterwards",
        requirements: [
          {
            kind: "quest-status",
            questId: "the-twisted-wilds",
            status: "completed",
          },
        ],
      },
      { text: "I had another question.", nextNodeId: "greeting" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-consult": {
    text:
      "Near Duskgrove I saw wolves turn on their own pack. Their wounds gave off a faint violet " +
      "light, as though something inside them wanted to escape. I couldn't get close enough to " +
      "study them. The northern fang and those reports from Goldvale may be pieces of the same " +
      "puzzle.",
    choices: [
      {
        text: "Let's investigate the woodland before drawing conclusions.",
        nextNodeId: "roots-samples",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "beneath-the-roots",
            objectiveId: "consult",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "beneath-the-roots",
            objectiveId: "consult",
          },
        ],
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-progress": {
    text: "There is much to compare, but little we can claim for certain. What have you brought?",
    choices: [
      {
        text: "Which specimens do you need?",
        nextNodeId: "roots-samples",
        requirements: [
          {
            kind: "quest-stage",
            questId: "beneath-the-roots",
            stageId: "woodland",
          },
        ],
      },
      {
        text: "I've brought the salmon, silverleaf and roots.",
        nextNodeId: "roots-samples-delivered",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "beneath-the-roots",
            objectiveId: "samples",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "beneath-the-roots",
            objectiveId: "samples",
          },
        ],
      },
      {
        text: "What fragments do you need?",
        nextNodeId: "roots-fragments",
        requirements: [
          {
            kind: "quest-stage",
            questId: "beneath-the-roots",
            stageId: "corruption",
          },
        ],
      },
      {
        text: "I've brought the twenty-five fragments.",
        nextNodeId: "roots-fragments-delivered",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "beneath-the-roots",
            objectiveId: "fragments",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "beneath-the-roots",
            objectiveId: "fragments",
          },
        ],
      },
      {
        text: "Can we discuss what the evidence means?",
        nextNodeId: "roots-findings",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "beneath-the-roots",
            objectiveId: "findings",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "beneath-the-roots",
            objectiveId: "findings",
          },
        ],
      },
      {
        text: "What can we conclude from all of this?",
        nextNodeId: "roots-settled",
        requirements: [{ kind: "quest-ready", questId: "beneath-the-roots" }],
        effects: [{ kind: "complete-quest", questId: "beneath-the-roots" }],
      },
      { text: "I had another question.", nextNodeId: "corruption-business" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-samples": {
    text:
      "Bring a hundred raw salmon from the waters that feed our settlements, ten silverleaf and " +
      "three Roots of Yggdrasil. Some fish will feed those assisting the research; I will " +
      "examine a selection. The roots are rare, but their faint living pulse may offer a point " +
      "of comparison with the corrupted creatures.",
    choices: [
      { text: "I had another question.", nextNodeId: "roots-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-samples-delivered": {
    text:
      "The fish look ordinary, and the silverleaf is much as Yrsa described. But there is " +
      "something curious in the roots. They carry a gentle, steady pulse, very different from " +
      "the light in the wolves' wounds. I want to compare this with the ancient markings found " +
      "around these woods.",
    choices: [
      {
        text: "What would help you make that comparison?",
        nextNodeId: "roots-fragments",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-fragments": {
    text:
      "Twenty-five ordinary rune fragments, please. Forest wraiths in Duskgrove sometimes leave " +
      "such fragments, although pieces gathered elsewhere will do. I do not need a translation " +
      "yet; I want to see whether the forms repeat.",
    choices: [
      { text: "I had another question.", nextNodeId: "roots-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-fragments-delivered": {
    text:
      "There are similarities here. Some marks curve inward, others split as if to suggest a " +
      "flow being interrupted. I can't yet say what they meant to those who carved them. Let us " +
      "consider the findings together.",
    choices: [
      { text: "Let's discuss the findings.", nextNodeId: "roots-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-findings": {
    text:
      "The plants and fish show no obvious common affliction, while the roots and the strange " +
      "light suggest something that ordinary disease cannot explain. I suspect the natural " +
      "forces that sustain these lands have been disturbed. The wolves of Eldermoor seem " +
      "particularly susceptible.",
    choices: [
      {
        text: "Then this may be something darker than a disease.",
        nextNodeId: "roots-settled",
        requirements: [{ kind: "quest-ready", questId: "beneath-the-roots" }],
        effects: [{ kind: "complete-quest", questId: "beneath-the-roots" }],
      },
      { text: "I had another question.", nextNodeId: "roots-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "roots-settled": {
    text:
      "Perhaps magic, although that word is no answer in itself. We need to contain what we can " +
      "while we learn more about the cause. The wolves of Duskgrove cannot be left to attack " +
      "travellers and each other.",
    choices: [
      {
        text: "What can we do about the wolves?",
        nextNodeId: "wilds-offer",
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-roots",
            status: "completed",
          },
          {
            kind: "quest-status",
            questId: "the-twisted-wilds",
            status: "not-started",
          },
        ],
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-offer": {
    text:
      "The wolves deep in Duskgrove are scarcely recognisable now. Their wounds shine violet, " +
      "and they seem driven to aggression even against their own kind. We must protect those " +
      "who live here and recover evidence strong enough to study safely.",
    choices: [
      { text: "How can we prepare?", nextNodeId: "wilds-request" },
      {
        text: "Will defeating them end the corruption?",
        nextNodeId: "wilds-reasons",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-reasons": {
    text:
      "I doubt it. An affected wolf is not necessarily the source of its affliction. But every " +
      "creature driven to violence is a danger to the woodland and its people. We can contain " +
      "the immediate danger while we search for the underlying cause.",
    choices: [
      { text: "Let's prepare the expedition.", nextNodeId: "wilds-request" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-request": {
    text:
      "Bring a hundred portions of Salmon and Kelp for the scholars and those helping keep the " +
      "roads clear, and ten Spiritroot for my comparisons. Once we are prepared, defeat three " +
      "hundred corrupted wolves. If you discover a heart that still carries the strange light, " +
      "bring it to me.",
    choices: [
      {
        text: "I'll bring the provisions and investigate Duskgrove.",
        nextNodeId: "wilds-agreed",
        requirements: questStartRequirements(theTwistedWilds),
        effects: [{ kind: "start-quest", questId: "the-twisted-wilds" }],
      },
      {
        text: "How should I prepare before promising you so much?",
        nextNodeId: "wilds-readiness",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-readiness": {
    text:
      "You will need to be comfortable cooking salmon and gathering kelp from Greywater Coast. " +
      "Spiritroot is a rare find among herbs, so don't be discouraged if it takes time. Bring " +
      "what you can gather when you are ready.",
    choices: [
      { text: "I had another question.", nextNodeId: "wilds-request" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-agreed": {
    text:
      "Keep the materials in the bank if you prefer. I will arrange for the stores to be " +
      "collected here in Alvheim. Do not venture against the wolves until the preparations are " +
      "complete.",
    choices: [
      { text: "About the preparations...", nextNodeId: "wilds-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-progress": {
    text: "What news from the twisted woodland?",
    choices: [
      {
        text: "Remind me what supplies you need.",
        nextNodeId: "wilds-supplies",
        requirements: [
          {
            kind: "quest-stage",
            questId: "the-twisted-wilds",
            stageId: "preparations",
          },
        ],
      },
      {
        text: "I've brought the meals and Spiritroot.",
        nextNodeId: "wilds-supplied",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "the-twisted-wilds",
            objectiveId: "prepare",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "the-twisted-wilds",
            objectiveId: "prepare",
          },
        ],
      },
      {
        text: "Where should I seek the corrupted wolves?",
        nextNodeId: "wilds-hunt",
        requirements: [
          {
            kind: "quest-stage",
            questId: "the-twisted-wilds",
            stageId: "corrupted-wolves",
          },
        ],
      },
      {
        text: "I've defeated the wolves and recovered a corrupted heart.",
        nextNodeId: "wilds-settled",
        requirements: [{ kind: "quest-ready", questId: "the-twisted-wilds" }],
        effects: [{ kind: "complete-quest", questId: "the-twisted-wilds" }],
      },
      { text: "I had another question.", nextNodeId: "corruption-business" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-supplies": {
    text:
      "A hundred portions of Salmon and Kelp and ten Spiritroot. The meals are for our people; " +
      "the herbs will help me compare the influence of the corruption with ordinary living " +
      "roots.",
    choices: [
      { text: "I had another question.", nextNodeId: "wilds-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-supplied": {
    text:
      "We have what we need. Go to Duskgrove and defeat three hundred corrupted wolves. Watch " +
      "for a heart that continues to pulse with the violet light. I want to see whether the " +
      "corruption remains even after the creature has fallen.",
    choices: [
      { text: "I'll return with what I find.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "wilds-progress" },
    ],
  },
  "wilds-hunt": {
    text:
      "Duskgrove. Defeat three hundred corrupted wolves and recover the Corrupted Heart. If the " +
      "heart has not appeared by the time the pack is thinned, keep investigating the remaining " +
      "wolves. Both the hunt and the sample matter.",
    choices: [
      { text: "I had another question.", nextNodeId: "wilds-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wilds-settled": {
    text:
      "The light still pulses within it. You have brought the woodland some peace, but the " +
      "force behind this has not disappeared. I will study the heart and keep watch for further " +
      "signs. These gloves are for you: the Rootwarden's Grips. I traced their wards from the " +
      "calmer patterns in the roots you brought me. They may serve you well against forces we " +
      "do not yet understand.",
    choices: [
      {
        text: "Do you think we will face this corruption again?",
        nextNodeId: "wilds-afterwards",
      },
      { text: "May the woodland remain peaceful.", nextNodeId: "farewell" },
    ],
  },
  "wilds-afterwards": {
    text:
      "I hope not, but I cannot promise it. Wear the grips when the road leads you towards " +
      "strange powers. If the corruption surfaces again, we will have evidence and a better " +
      "place to begin. For now, you have earned some peace of your own.",
    choices: [
      { text: "I'll keep watch for further signs.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "corruption-business" },
    ],
  },
} satisfies DialogueDefinition["nodes"];
