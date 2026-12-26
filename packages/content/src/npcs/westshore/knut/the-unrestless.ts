import type { DialogueDefinition } from "@glodvaka/domain";
import { questStartRequirements } from "../../../quests/quest-start-requirements";
import { beneathTheTide } from "../../../quests/the-unrestless/beneath-the-tide";

export const unrestlessDialogueNodes = {
  "drowned-duty": {
    text:
      "The survivors' tale worries me. An enemy capable of directing others is worse than a " +
      "crowd of wandering dead. We need to secure the coast.",
    choices: [
      {
        text: "How can I help prepare your men?",
        nextNodeId: "tide-offer",
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-tide",
            status: "not-started",
          },
          {
            kind: "quest-status",
            questId: "what-the-sea-keeps",
            status: "completed",
          },
        ],
      },
      {
        text: "About the supplies for the watch...",
        nextNodeId: "tide-watch-progress",
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-tide",
            status: "active",
          },
        ],
      },
      {
        text: "How is the coast now?",
        nextNodeId: "tide-watch-after",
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
        nextNodeId: "greeting",
      },
    ],
  },
  "tide-offer": {
    text:
      "Bring a hundred cooked salmon, two hundred steel arrows and twenty steel long swords. We " +
      "must make sure the watch is fed and well armed. Then confront the drowned: three hundred " +
      "warriors and a hundred of the seers that seem to direct them.",
    choices: [
      {
        text: "I'll help provision the watch and face the drowned.",
        nextNodeId: "tide-watch-started",
        requirements: questStartRequirements(beneathTheTide),
        effects: [{ kind: "start-quest", questId: "beneath-the-tide" }],
      },
      {
        text: "What should I be ready for?",
        nextNodeId: "tide-watch-advice",
      },
      {
        text: "I'll return when I'm ready.",
        nextNodeId: "farewell",
      },
    ],
  },
  "tide-watch-advice": {
    text:
      "Steel is a demanding metal. You'll need to be able to work it, fletch strong arrows, and " +
      "fish and cook enough food to keep us supplied. The seers strike in ways a shield alone " +
      "may not stop, so prepare your own equipment carefully.",
    choices: [
      {
        text: "Let's go over the supplies again.",
        nextNodeId: "tide-offer",
      },
      {
        text: "I'll return when I'm ready.",
        nextNodeId: "farewell",
      },
    ],
  },
  "tide-watch-started": {
    text:
      "Bring the supplies here to Skjoldvik. Once the watch is ready, head to the Drowned " +
      "Barrow. If the seers carry marked stones, Vidar will want to see them.",
    choices: [
      {
        text: "About the supplies...",
        nextNodeId: "tide-watch-progress",
      },
      {
        text: "I'll return when I'm ready.",
        nextNodeId: "farewell",
      },
    ],
  },
  "tide-watch-progress": {
    text:
      "I need the salmon, steel arrows and swords before I can send the watch out. After that, " +
      "put the warriors and seers back beneath the tide, and return any unusual runestone to " +
      "Vidar.",
    choices: [
      {
        text: "I've brought the salmon, arrows and swords.",
        nextNodeId: "tide-watch-ready",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "beneath-the-tide",
            objectiveId: "supplies",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "beneath-the-tide",
            objectiveId: "supplies",
          },
        ],
      },
      {
        text: "Where should I confront the drowned?",
        nextNodeId: "tide-watch-hunt",
        requirements: [
          {
            kind: "quest-stage",
            questId: "beneath-the-tide",
            stageId: "breaking-the-tide",
          },
        ],
      },
      {
        text: "Where do I take the runestone?",
        nextNodeId: "tide-watch-referral",
        requirements: [
          {
            kind: "quest-stage",
            questId: "beneath-the-tide",
            stageId: "comparing-runes",
          },
        ],
      },
      {
        text: "Who should hear the findings?",
        nextNodeId: "tide-watch-referral",
        requirements: [
          {
            kind: "quest-stage",
            questId: "beneath-the-tide",
            stageId: "findings",
          },
        ],
      },
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "drowned-duty",
      },
    ],
  },
  "tide-watch-ready": {
    text:
      "Good work. The watch can hold the coast while you deal with the drowned at their barrow. " +
      "Three hundred warriors, and a hundred seers. Recover a marked runestone from a seer if " +
      "you can; Vidar in Oakridge is waiting for it.",
    choices: [
      {
        text: "I'll head to the Drowned Barrow.",
        nextNodeId: "farewell",
      },
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "tide-watch-progress",
      },
    ],
  },
  "tide-watch-hunt": {
    text:
      "The Drowned Barrow, where Sigrun saw them. The warriors are formidable, but be " +
      "especially cautious around the seers. Keep searching if the runestone does not turn up " +
      "during the hunt.",
    choices: [
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "tide-watch-progress",
      },
      {
        text: "I'll return when I'm ready.",
        nextNodeId: "farewell",
      },
    ],
  },
  "tide-watch-referral": {
    text:
      "Take the stone and your account to Vidar in Oakridge. He is the one who can compare " +
      "those markings with what you found in Goldvale.",
    choices: [
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "tide-watch-progress",
      },
      {
        text: "I'll return when I'm ready.",
        nextNodeId: "farewell",
      },
    ],
  },
  "tide-watch-after": {
    text:
      "The fishermen can return to their routes with a little less fear. We will keep a watch " +
      "on the barrow while Vidar studies those stones. You have my thanks.",
    choices: [
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "greeting",
      },
    ],
  },
} satisfies DialogueDefinition["nodes"];
