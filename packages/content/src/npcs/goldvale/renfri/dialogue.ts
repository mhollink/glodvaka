import type { DialogueDefinition } from "@glodvaka/domain";
import { againstTheirNature } from "../../../quests/an-unnatural-hunger/against-their-nature";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const renfriDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A leaf, a bone, a drop of sap. Each can tell a story, if you know what to look for.",
      choices: [
        { text: "What do you study here?", nextNodeId: "herbs" },
        {
          text: "Ragnar asked me to speak with you about the wolves.",
          nextNodeId: "renfri-wolves",
          requirements: [
            {
              kind: "quest-stage",
              questId: "wolves-at-the-gate",
              stageId: "evidence",
            },
          ],
        },
        {
          text: "I've brought the five wolf fangs.",
          nextNodeId: "renfri-conclusion",
          requirements: [
            { kind: "quest-ready", questId: "wolves-at-the-gate" },
          ],
          effects: [{ kind: "complete-quest", questId: "wolves-at-the-gate" }],
        },
        {
          text: "Could we look for a natural cause?",
          nextNodeId: "samples-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "not-started",
            },
          ],
        },
        {
          text: "About the plants you wanted to investigate...",
          nextNodeId: "samples-progress",
          requirements: [
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "active",
            },
          ],
        },
        {
          text: "Have you heard anything from the north?",
          nextNodeId: "samples-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "completed",
            },
          ],
        },
        { text: "I'll leave you to your work.", nextNodeId: "farewell" },
      ],
    },
    herbs: {
      text:
        "Goldvale has more useful plants than most travellers notice. I record what grows here " +
        "and how it changes through the seasons. A healer must learn to recognise an ordinary " +
        "leaf before looking for a remarkable one.",
      choices: [
        {
          text: "How do you know which plants are safe?",
          nextNodeId: "herb-knowledge",
        },
        { text: "I had another question.", nextNodeId: "greeting" },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "herb-knowledge": {
      text:
        "Patience, careful observation and the willingness to admit that I do not know. A plant " +
        "can look much like another until you examine its stem and the way the leaves grow.",
      choices: [
        { text: "I had another question.", nextNodeId: "greeting" },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "renfri-wolves": {
      text:
        "Tell me what Ragnar and the watch observed. Wolves will defend their young, and hunger " +
        "may make them bold, but repeated attacks without prey nearby are worth investigating.",
      choices: [
        {
          text: "They were aggressive even when there was no reason to approach us.",
          nextNodeId: "renfri-fangs",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "wolves-at-the-gate",
              objectiveId: "consult",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "wolves-at-the-gate",
              objectiveId: "consult",
            },
          ],
        },
        {
          text: "I'd like you to examine the fangs.",
          nextNodeId: "renfri-fangs",
          requirements: [
            {
              kind: "quest-stage",
              questId: "wolves-at-the-gate",
              stageId: "evidence",
            },
          ],
        },
        { text: "I had another question.", nextNodeId: "greeting" },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "renfri-fangs": {
      text:
        "I need five ordinary wolf fangs. I can compare their surfaces and colour against " +
        "specimens I know to be healthy. If you have already told me what the watch saw and " +
        "have the fangs, hand them over.",
      choices: [
        {
          text: "Here are the five fangs.",
          nextNodeId: "renfri-conclusion",
          requirements: [
            { kind: "quest-ready", questId: "wolves-at-the-gate" },
          ],
          effects: [{ kind: "complete-quest", questId: "wolves-at-the-gate" }],
        },
        {
          text: "Let me tell you what we saw first.",
          nextNodeId: "renfri-wolves",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "wolves-at-the-gate",
              objectiveId: "consult",
            },
          ],
        },
        { text: "I'll return with the fangs.", nextNodeId: "farewell" },
        { text: "I had another question.", nextNodeId: "greeting" },
      ],
    },
    "renfri-conclusion": {
      text:
        "Look closely. There is a faint discolouration near the roots of these teeth. Ragnar's " +
        "account does not point to starvation, and I recognise no familiar disease in the " +
        "specimens. That does not rule out a natural cause. We need more evidence.",
      choices: [
        {
          text: "How can we investigate further?",
          nextNodeId: "samples-offer",
          requirements: [
            {
              kind: "quest-status",
              questId: "wolves-at-the-gate",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "against-their-nature",
              status: "not-started",
            },
          ],
        },
        {
          text: "I'll leave the specimens with you.",
          nextNodeId: "farewell",
        },
      ],
    },
    "samples-offer": {
      text:
        "If something has changed in the land, its effects may begin with the plants and the " +
        "creatures that feed on them. Bring me samples of the berries and herbs from Goldvale " +
        "so I can compare them against my records.",
      choices: [
        {
          text: "What exactly should I collect?",
          nextNodeId: "samples-request",
        },
        {
          text: "Why plants, if wolves eat meat?",
          nextNodeId: "samples-reasons",
        },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-reasons": {
      text:
        "The deer and smaller animals live on what grows here, and wolves live on them. What " +
        "changes in one part of the woodland can reach another. We must not assume a strange " +
        "tooth means a strange disease.",
      choices: [
        {
          text: "Then let's examine the plants.",
          nextNodeId: "samples-request",
        },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-request": {
      text:
        "Fifty bilberries, fifty elderberries, ten yarrow and one mugwort. The herbs may turn " +
        "up among other foraged finds, so take your time. Existing specimens from your bank " +
        "will do.",
      choices: [
        {
          text: "I'll gather the samples.",
          nextNodeId: "samples-agreed",
          requirements: questStartRequirements(againstTheirNature),
          effects: [{ kind: "start-quest", questId: "against-their-nature" }],
        },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-agreed": {
      text:
        "Thank you. Bring the specimens here when you have them all. I will compare them with " +
        "plants gathered before the wolves began behaving strangely.",
      choices: [
        { text: "About the samples...", nextNodeId: "samples-progress" },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-progress": {
      text: "Have you had any luck with our investigation?",
      choices: [
        {
          text: "Remind me which specimens you need.",
          nextNodeId: "samples-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "against-their-nature",
              stageId: "gathering-samples",
            },
          ],
        },
        {
          text: "I've brought all the berries and herbs.",
          nextNodeId: "samples-examined",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "against-their-nature",
              objectiveId: "samples",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "against-their-nature",
              objectiveId: "samples",
            },
          ],
        },
        {
          text: "Who should I speak with next?",
          nextNodeId: "samples-north",
          requirements: [
            {
              kind: "quest-stage",
              questId: "against-their-nature",
              stageId: "comparing-findings",
            },
          ],
        },
        { text: "I had another question.", nextNodeId: "greeting" },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-guidance": {
      text:
        "Fifty bilberries and fifty elderberries can be gathered in Sunmead Meadow. Look for " +
        "ten yarrow and one mugwort among your other finds. You needn't carry the whole " +
        "collection here at once.",
      choices: [
        { text: "I had another question.", nextNodeId: "samples-progress" },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-examined": {
      text:
        "The plants appear much as they always have. No unfamiliar marks, no strange growth, " +
        "nothing that explains the fangs. That is useful even if it is not the answer we hoped " +
        "for. I would like to compare our observations with someone who knows the northern " +
        "wildlife.",
      choices: [
        {
          text: "Who in the north might help?",
          nextNodeId: "samples-north",
        },
        { text: "I'll come back when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "samples-north": {
      text:
        "Sven, a trapper in Frosthollow's Rimewood Forest. He knows the habits of the northern " +
        "packs better than most. Tell him what we found and let him describe what he has seen " +
        "before drawing any conclusions.",
      choices: [
        { text: "I had another question.", nextNodeId: "samples-progress" },
        { text: "I'll look for Sven.", nextNodeId: "farewell" },
      ],
    },
    "samples-afterwards": {
      text:
        "Sven's observations are worth more than a dozen guesses of mine. I will keep checking " +
        "the local herbs and preserve the fangs until we know more.",
      choices: [{ text: "Thank you, Renfri.", nextNodeId: "farewell" }],
    },
    farewell: {
      text: "Take care on the roads, and keep an eye on what grows beside them.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
