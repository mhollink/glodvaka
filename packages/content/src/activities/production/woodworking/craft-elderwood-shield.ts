import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftElderwoodShield = {
  id: "craft-elderwood-shield",
  kind: "production",
  name: "Craft Elderwood Shield",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 187,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 77 }],
  inputs: [{ itemId: "elderwood-plank", quantity: 3 }],
  outputs: [{ itemId: "elderwood-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
