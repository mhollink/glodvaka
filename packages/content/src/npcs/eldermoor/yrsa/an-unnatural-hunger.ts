import type { DialogueDefinition } from "@glodvaka/domain";
import { beneathTheRoots } from "../../../quests/an-unnatural-hunger/beneath-the-roots";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const unnaturalHungerDialogueNodes = {
  "root-offer": {
    text:
      "Sven sent you? Renfri found unusual markings in a fang, and the northern wolves bear " +
      "them too. Our gatherers have reported animals in Eldermoor behaving in much the same " +
      "way. I have found nothing in our plants that explains it.",
    choices: [
      { text: "Who might know more?", nextNodeId: "root-questions" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "root-questions": {
    text:
      "I tend to the things that grow. Alva studies the old marks and the forces they may once " +
      "have described. She has seen something near Duskgrove that I cannot explain through " +
      "herbs alone. She is in Alvheim.",
    choices: [
      {
        text: "I'll discuss the reports with Alva.",
        nextNodeId: "root-agreed",
        requirements: questStartRequirements(beneathTheRoots),
        effects: [{ kind: "start-quest", questId: "beneath-the-roots" }],
      },
      {
        text: "How should I prepare before travelling there?",
        nextNodeId: "root-readiness",
      },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "root-readiness": {
    text:
      "Alva has asked for fish from our waters before, both for her work and for those helping " +
      "her. Make sure you know how to catch salmon before you undertake this investigation. The " +
      "Mosswater is a good place to learn.",
    choices: [
      { text: "I had another question.", nextNodeId: "root-questions" },
      { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
    ],
  },
  "root-agreed": {
    text:
      "Tell Alva what Renfri and Sven observed, and let her tell you what she saw near " +
      "Duskgrove. Do not start with the conclusion that this is magic. We have too many " +
      "questions still.",
    choices: [
      { text: "I'll find her in Alvheim.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "greeting" },
    ],
  },
  "root-referral": {
    text:
      "Alva is in Alvheim. She will know better than I do what else the investigation requires. " +
      "Speak to her there and follow her guidance.",
    choices: [
      { text: "Thank you, Yrsa.", nextNodeId: "farewell" },
      { text: "I had another question.", nextNodeId: "greeting" },
    ],
  },
} satisfies DialogueDefinition["nodes"];
