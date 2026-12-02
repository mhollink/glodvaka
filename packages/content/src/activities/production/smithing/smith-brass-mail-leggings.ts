import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassMailLeggings = {
  id: "smith-brass-mail-leggings",
  kind: "production",
  name: "Create Brass Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 24,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 7 }],
  inputs: [{ itemId: "brass-ingot", quantity: 3 }],
  outputs: [{ itemId: "brass-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
