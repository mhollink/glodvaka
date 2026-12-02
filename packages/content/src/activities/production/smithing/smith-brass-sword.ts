import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassSword = {
  id: "smith-brass-sword",
  kind: "production",
  name: "Create Brass Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 14,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 2 }],
  inputs: [{ itemId: "brass-ingot", quantity: 2 }],
  outputs: [{ itemId: "brass-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
