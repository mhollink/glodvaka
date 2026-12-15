import type { QuestDefinition } from "@glodvaka/domain";

export const theCoastWatch = {
  id: "the-coast-watch",
  name: "The Coast Watch",
  description:
    "Follow Ragnar's dispatch to the coast and investigate the raiders.",
  startNpcId: "knut",
  completionNpcId: "knut",
  requirements: [
    {
      kind: "quest-status",
      questId: "honour-among-thieves",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "landing-1",
      kind: "kill-monsters",
      monsterId: "coastal-raider",
      quantity: 25,
      description: "Defeat 25 coastal raiders.",
    },
    {
      id: "landing-2",
      kind: "kill-monsters",
      monsterId: "raider-archer",
      quantity: 15,
      description: "Defeat 15 raider archers.",
    },
    {
      id: "manifest",
      kind: "deliver-items",
      items: [{ itemId: "raider-cargo-manifest", quantity: 1 }],
      description: "Return the raider cargo manifest to Knut.",
    },
  ],
  stages: [
    {
      id: "landing",
      title: "Disrupt the landing",
      objectiveIds: ["landing-1", "landing-2"],
      guidance: "Fight coastal raiders and raider archers at Raiders' Landing.",
    },
    {
      id: "manifest",
      title: "Recover the manifest",
      objectiveIds: ["manifest"],
      guidance:
        "Fight the Raider Captain until the unique manifest drops, then bring it to Knut.",
    },
  ],
  journal: [
    "Defeat 25 coastal raiders.",
    "Defeat 15 raider archers.",
    "Return the raider cargo manifest to Knut.",
  ],
  rewards: {
    coins: 20_000,
    experience: [
      { skillId: "attack", amount: 5_250 },
      { skillId: "defense", amount: 4_000 },
    ],
  },
} satisfies QuestDefinition;
