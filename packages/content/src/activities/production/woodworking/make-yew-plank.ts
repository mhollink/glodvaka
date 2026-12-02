import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftYewPlank = {
  id: "craft-yew-plank",
  kind: "production",
  name: "Make Yew Plank",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 59,
  requiredFacility: ["sawmill"],
  requirements: [{ skillId: "woodworking", level: 50 }],
  inputs: [{ itemId: "yew-log", quantity: 1 }],
  outputs: [{ itemId: "yew-plank", quantity: 1 }],
} satisfies ProductionActivityDefinition;
