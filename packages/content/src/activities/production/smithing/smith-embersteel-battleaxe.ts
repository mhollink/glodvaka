import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelBattleaxe = {
  id: "smith-embersteel-battleaxe",
  kind: "production",
  name: "Create Embersteel Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 160,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 79 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "embersteel-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
