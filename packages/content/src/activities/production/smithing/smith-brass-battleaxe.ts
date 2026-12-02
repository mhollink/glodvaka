import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassBattleaxe = {
  id: "smith-brass-battleaxe",
  kind: "production",
  name: "Create Brass Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 22,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 5 }],
  inputs: [{ itemId: "brass-ingot", quantity: 3 }],
  outputs: [{ itemId: "brass-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
