import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassGreatSword = {
  id: "smith-brass-great-sword",
  kind: "production",
  name: "Create Brass Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 33,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 9 }],
  inputs: [{ itemId: "brass-ingot", quantity: 5 }],
  outputs: [{ itemId: "brass-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
