import type { ProductionActivityDefinition } from "@glodvaka/domain";

interface ToolRecipeOptions {
  readonly itemId: string;
  readonly name: string;
  readonly ingotId: string;
  readonly handleId: string;
  readonly level: number;
  readonly durationMs: number;
  readonly experiencePerAction: number;
}

export function createToolRecipe(
  options: ToolRecipeOptions,
): ProductionActivityDefinition {
  return {
    id: `smith-${options.itemId}`,
    kind: "production",
    name: `Create ${options.name}`,
    skillId: "smithing",
    durationMs: options.durationMs,
    experiencePerAction: options.experiencePerAction,
    requiredFacility: ["forge"],
    requirements: [{ skillId: "smithing", level: options.level }],
    inputs: [
      { itemId: options.handleId, quantity: 1 },
      { itemId: options.ingotId, quantity: 2 },
    ],
    outputs: [{ itemId: options.itemId, quantity: 1 }],
  };
}
