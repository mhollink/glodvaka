import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassGreatBattleaxe = {
  id: "smith-brass-great-battleaxe",
  kind: "production",
  name: "Create Brass Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 39,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 11 }],
  inputs: [{ itemId: "brass-ingot", quantity: 5 }],
  outputs: [{ itemId: "brass-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
