import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftBirchPlank = {
  id: "craft-birch-plank",
  kind: "production",
  name: "Make Birch Plank",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 15,
  requiredFacility: ["sawmill"],
  requirements: [{ skillId: "woodworking", level: 1 }],
  inputs: [{ itemId: "birch-log", quantity: 1 }],
  outputs: [{ itemId: "birch-plank", quantity: 1 }],
} satisfies ProductionActivityDefinition;
