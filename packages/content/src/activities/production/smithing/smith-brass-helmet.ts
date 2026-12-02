import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassHelmet = {
  id: "smith-brass-helmet",
  kind: "production",
  name: "Create Brass Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 18,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 4 }],
  inputs: [{ itemId: "brass-ingot", quantity: 2 }],
  outputs: [{ itemId: "brass-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
