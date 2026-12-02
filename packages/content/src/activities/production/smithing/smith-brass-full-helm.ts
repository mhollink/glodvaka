import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassFullHelm = {
  id: "smith-brass-full-helm",
  kind: "production",
  name: "Create Brass Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 30,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 10 }],
  inputs: [{ itemId: "brass-ingot", quantity: 3 }],
  outputs: [{ itemId: "brass-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
