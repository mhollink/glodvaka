import type { DialogueDefinition } from "@glodvaka/domain";
import { howlsInTheFrost } from "../../../quests/an-unnatural-hunger/howls-in-the-frost";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const unnaturalHungerDialogueNodes = {
  "hunger-business": {
    text: "What have you learned of the wolves?",
    choices: [
      {
        text: "Renfri asked me to compare our findings.",
        nextNodeId: "sven-compare",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "against-their-nature",
            objectiveId: "compare",
          },
        ],
      },
      {
        text: "Do you think these observations are connected?",
        nextNodeId: "sven-compare-settled",
        requirements: [
          { kind: "quest-ready", questId: "against-their-nature" },
        ],
        effects: [{ kind: "complete-quest", questId: "against-their-nature" }],
      },
      {
        text: "How can I help the hunters?",
        nextNodeId: "frost-offer",
        requirements: [
          {
            kind: "quest-status",
            questId: "against-their-nature",
            status: "completed",
          },
          {
            kind: "quest-status",
            questId: "howls-in-the-frost",
            status: "not-started",
          },
        ],
      },
      {
        text: "About the work in Rimewood...",
        nextNodeId: "frost-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: "howls-in-the-frost",
            status: "active",
          },
        ],
      },
      {
        text: "Where should I look for more answers?",
        nextNodeId: "frost-referral",
        requirements: [
          {
            kind: "quest-status",
            questId: "howls-in-the-frost",
            status: "completed",
          },
        ],
      },
      { text: "I had another question.", nextNodeId: "greeting" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "sven-compare": {
    text:
      "I've followed frost wolves all my life. Lately their tracks circle roads where no prey " +
      "passes. Some have abandoned good hunting grounds entirely. If your herbalist found " +
      "nothing wrong with the plants, I cannot offer a familiar explanation either.",
    choices: [
      {
        text: "That sounds just like the reports from Goldvale.",
        nextNodeId: "sven-compared",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "against-their-nature",
            objectiveId: "compare",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "against-their-nature",
            objectiveId: "compare",
          },
        ],
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "sven-compared": {
    text:
      "Two regions, the same bewildering behaviour. Traders speak of trouble with wildlife " +
      "farther south as well, though I haven't seen it myself. We should take the reports " +
      "seriously without pretending we know their cause.",
    choices: [
      {
        text: "We should keep looking for an explanation.",
        nextNodeId: "sven-compare-settled",
        requirements: [
          { kind: "quest-ready", questId: "against-their-nature" },
        ],
        effects: [{ kind: "complete-quest", questId: "against-their-nature" }],
      },
      { text: "I had another question.", nextNodeId: "hunger-business" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "sven-compare-settled": {
    text:
      "Whatever is behind this, our hunters have been forced off their usual paths. Travellers " +
      "are being threatened. Knowing more about the wolves will have to begin with keeping " +
      "people safe.",
    choices: [
      {
        text: "What can I do to help?",
        nextNodeId: "frost-offer",
        requirements: [
          {
            kind: "quest-status",
            questId: "against-their-nature",
            status: "completed",
          },
          {
            kind: "quest-status",
            questId: "howls-in-the-frost",
            status: "not-started",
          },
        ],
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-offer": {
    text:
      "The wolves are attacking where they never used to. If we are to thin the pack, the " +
      "hunters need fresh stores and sound gear. A cold night is no time to discover you're out " +
      "of food or arrows.",
    choices: [
      {
        text: "Tell me what the hunters need.",
        nextNodeId: "frost-request",
      },
      {
        text: "Why not simply avoid the woods?",
        nextNodeId: "frost-reasons",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-reasons": {
    text:
      "The people still need food and hides. We cannot abandon the forest to the wolves, nor " +
      "should we wipe out every wolf we see. Give the hunters enough room to work safely.",
    choices: [
      { text: "Then let's prepare them.", nextNodeId: "frost-request" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-request": {
    text:
      "A hundred portions of Bream on Hearthbread, five hundred iron arrows and fifty cowhides. " +
      "The meal will travel well, and hides will let us patch torn gear. Once the hunters are " +
      "ready, help us drive back a hundred and fifty frost wolves.",
    choices: [
      {
        text: "I'll supply the hunters and help thin the pack.",
        nextNodeId: "frost-agreed",
        requirements: questStartRequirements(howlsInTheFrost),
        effects: [{ kind: "start-quest", questId: "howls-in-the-frost" }],
      },
      {
        text: "What should I learn before taking on the work?",
        nextNodeId: "frost-readiness",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-readiness": {
    text:
      "You'll need to be handy with an iron arrow and comfortable at the woodworking bench. " +
      "Practice fletching iron arrows before you promise me five hundred. Bjarne's meal from " +
      "Goldvale will do nicely.",
    choices: [
      { text: "I had another question.", nextNodeId: "frost-request" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-agreed": {
    text:
      "Bring everything here when you have it. Goods set aside in the bank are just as good as " +
      "those in your pack.",
    choices: [
      {
        text: "About the hunters' supplies...",
        nextNodeId: "frost-progress",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-progress": {
    text: "How fares our work in Rimewood?",
    choices: [
      {
        text: "Remind me of the supplies.",
        nextNodeId: "frost-supplies",
        requirements: [
          {
            kind: "quest-stage",
            questId: "howls-in-the-frost",
            stageId: "support",
          },
        ],
      },
      {
        text: "I've brought the meals, arrows and hides.",
        nextNodeId: "frost-supplied",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "howls-in-the-frost",
            objectiveId: "support",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "howls-in-the-frost",
            objectiveId: "support",
          },
        ],
      },
      {
        text: "Where should I look for the wolves?",
        nextNodeId: "frost-hunt",
        requirements: [
          {
            kind: "quest-stage",
            questId: "howls-in-the-frost",
            stageId: "thin-pack",
          },
        ],
      },
      {
        text: "The pack has thinned. What evidence do we need?",
        nextNodeId: "frost-fang",
        requirements: [
          {
            kind: "quest-stage",
            questId: "howls-in-the-frost",
            stageId: "evidence",
          },
        ],
      },
      {
        text: "I've dealt with the wolves and recovered a tainted fang.",
        nextNodeId: "frost-settled",
        requirements: [{ kind: "quest-ready", questId: "howls-in-the-frost" }],
        effects: [{ kind: "complete-quest", questId: "howls-in-the-frost" }],
      },
      { text: "I had another question.", nextNodeId: "hunger-business" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-supplies": {
    text:
      "A hundred Bream on Hearthbread, five hundred iron arrows and fifty cowhides. Bring them " +
      "to me together, then head into the woods.",
    choices: [
      { text: "I had another question.", nextNodeId: "frost-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-supplied": {
    text:
      "Good. The hunters can return to their work without going hungry. Find the frost wolves " +
      "here in Rimewood and defeat a hundred and fifty. If you find a darkened fang among them, " +
      "keep it for me.",
    choices: [
      { text: "I'll head into the forest.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "frost-progress" },
    ],
  },
  "frost-hunt": {
    text:
      "Rimewood Forest. Thin the frost wolves' numbers. A hundred and fifty should give us room " +
      "to hunt again. Look for fangs bearing the unusual markings Renfri described.",
    choices: [
      { text: "I had another question.", nextNodeId: "frost-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-fang": {
    text:
      "We still need the marked fang. If you haven't found one yet, keep examining the frost " +
      "wolves. Unlike an ordinary trophy, it may tell us why their behaviour changed.",
    choices: [
      { text: "I had another question.", nextNodeId: "frost-progress" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-settled": {
    text:
      "Those dark veins are nothing like a frost wolf's usual tooth. The hunters can work " +
      "safely again, but the fang worries me. A traveller from Eldermoor told me about wolves " +
      "near Myrheim that attacked even their own kind. Find someone who knows those woods.",
    choices: [
      {
        text: "Who should I look for in Eldermoor?",
        nextNodeId: "frost-referral",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "frost-referral": {
    text:
      "Yrsa, the herbalist at Thornbridge. Explain what Renfri found and what we saw here. I'll " +
      "keep the fang safe so the northern hunters have a record of what we found. If anyone can " +
      "point you towards an answer in Eldermoor, it is Yrsa.",
    choices: [
      { text: "I'll seek out Yrsa.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "hunger-business" },
    ],
  },
} satisfies DialogueDefinition["nodes"];
