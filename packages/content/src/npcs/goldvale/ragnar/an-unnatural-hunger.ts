import type { DialogueDefinition } from "@glodvaka/domain";
import { wolvesAtTheGate } from "../../../quests/an-unnatural-hunger/wolves-at-the-gate";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const unnaturalHungerDialogueNodes = {
  "daylight-wolves": {
    text:
      "The wolves have been following the roads even in daylight. More than one farmer has seen " +
      "them testing our fences. It is not like a wolf to risk a fight without a reason.",
    choices: [
      {
        text: "What can we do to keep people safe?",
        nextNodeId: "wolves-offer",
        requirements: [
          {
            kind: "quest-status",
            questId: "trouble-in-the-pasture",
            status: "completed",
          },
          {
            kind: "quest-status",
            questId: "wolves-at-the-gate",
            status: "not-started",
          },
        ],
      },
      {
        text: "How are we getting on with the wolves?",
        nextNodeId: "wolves-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: "wolves-at-the-gate",
            status: "active",
          },
        ],
      },
      {
        text: "Did Renfri find anything unusual?",
        nextNodeId: "wolves-afterwards",
        requirements: [
          {
            kind: "quest-status",
            questId: "wolves-at-the-gate",
            status: "completed",
          },
        ],
      },
      {
        text: "What about the men troubling the roads?",
        nextNodeId: "watch-business",
        requirements: [
          {
            kind: "quest-status",
            questId: "trouble-in-the-pasture",
            status: "completed",
          },
        ],
      },
      { text: "I'll keep my eyes open.", nextNodeId: "farewell" },
    ],
  },
  "wolves-offer": {
    text:
      "First we must see that the farms and settlement can withstand another raid. Bring a " +
      "hundred birch planks and twenty-five iron ingots. We'll use them to strengthen the gates " +
      "and palisades. Then thin out the pack at Wolf Clearing.",
    choices: [
      {
        text: "I'll help the watch reinforce the settlement.",
        nextNodeId: "wolves-agreed",
        requirements: questStartRequirements(wolvesAtTheGate),
        effects: [{ kind: "start-quest", questId: "wolves-at-the-gate" }],
      },
      { text: "Where can I get the iron?", nextNodeId: "wolves-readiness" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wolves-readiness": {
    text:
      "You can mine iron at Riverbend Quarry and work it at Torsten's forge. If you have not " +
      "worked iron before, learn that first. The timber can be cut at Oakridge's sawmill. We " +
      "need reliable fittings, not whatever happens to be lying about.",
    choices: [
      {
        text: "I know how to work iron. I'll bring the supplies.",
        nextNodeId: "wolves-agreed",
        requirements: questStartRequirements(wolvesAtTheGate),
        effects: [{ kind: "start-quest", questId: "wolves-at-the-gate" }],
      },
      { text: "I had another question.", nextNodeId: "wolves-offer" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wolves-agreed": {
    text:
      "Good. Bring the planks and ingots here, or leave them in the bank and I'll arrange their " +
      "collection. The workmen can take it from there.",
    choices: [
      { text: "About the fortifications...", nextNodeId: "wolves-progress" },
      { text: "I'll get to work.", nextNodeId: "farewell" },
    ],
  },
  "wolves-progress": {
    text: "How fares the work against the wolves?",
    choices: [
      {
        text: "What do we need for the walls?",
        nextNodeId: "wolves-materials",
        requirements: [
          {
            kind: "quest-stage",
            questId: "wolves-at-the-gate",
            stageId: "fortifications",
          },
        ],
      },
      {
        text: "I've brought the planks and ingots.",
        nextNodeId: "wolves-fortified",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "wolves-at-the-gate",
            objectiveId: "fortify",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "wolves-at-the-gate",
            objectiveId: "fortify",
          },
        ],
      },
      {
        text: "Where should I look for the pack?",
        nextNodeId: "wolves-hunt",
        requirements: [
          {
            kind: "quest-stage",
            questId: "wolves-at-the-gate",
            stageId: "drive-back",
          },
        ],
      },
      {
        text: "I've defeated seventy-five wolves. Something is not right.",
        nextNodeId: "wolves-reported",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "wolves-at-the-gate",
            objectiveId: "report",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "wolves-at-the-gate",
            objectiveId: "report",
          },
        ],
      },
      {
        text: "Where was I to take the fangs?",
        nextNodeId: "wolves-referral",
        requirements: [
          {
            kind: "quest-stage",
            questId: "wolves-at-the-gate",
            stageId: "evidence",
          },
        ],
      },
      { text: "I had another question.", nextNodeId: "daylight-wolves" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wolves-materials": {
    text:
      "One hundred birch planks and twenty-five iron ingots. Once the settlement is secure, you " +
      "can deal with the wolves.",
    choices: [
      { text: "I had another question.", nextNodeId: "wolves-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wolves-fortified": {
    text:
      "That's the last of the materials. We can keep the farms safe while you drive the pack " +
      "back. Go to Wolf Clearing and defeat seventy-five grey wolves.",
    choices: [
      {
        text: "I'll report back when the pack retreats.",
        nextNodeId: "farewell",
      },
      { text: "I had another question.", nextNodeId: "wolves-progress" },
    ],
  },
  "wolves-hunt": {
    text:
      "Wolf Clearing. Deal with seventy-five grey wolves. Bring back an " +
      "account of what you see, not just trophies. I want to know whether these animals behave " +
      "as they should.",
    choices: [
      { text: "I had another question.", nextNodeId: "wolves-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wolves-reported": {
    text:
      "So they lunged at you even when there was no prey nearby. Others have described the same " +
      "thing. A wolf normally knows when to retreat. I think we ought to ask someone who " +
      "understands the creatures and the plants they live among.",
    choices: [
      { text: "Who should I speak with?", nextNodeId: "wolves-referral" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "wolves-referral": {
    text:
      "Renfri, the herbalist in Greenhollow. Take five wolf fangs to her and tell her what we " +
      "have seen. Ordinary fangs will do, even ones you have stored away. She may recognise " +
      "something we missed.",
    choices: [
      { text: "I'll find Renfri.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "wolves-progress" },
    ],
  },
  "wolves-afterwards": {
    text:
      "Renfri has a better eye for these matters than I do. I will keep the roads safe while " +
      "she looks into what has changed. I would rather learn the truth than blame creatures " +
      "that may themselves be suffering.",
    choices: [{ text: "I'll keep that in mind.", nextNodeId: "farewell" }],
  },
} satisfies DialogueDefinition["nodes"];
