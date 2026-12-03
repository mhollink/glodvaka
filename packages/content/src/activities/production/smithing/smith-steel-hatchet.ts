import { createToolRecipe } from "./create-tool-recipe";

export const smithSteelHatchet = createToolRecipe({
  itemId: "steel-hatchet",
  name: "Steel Hatchet",
  ingotId: "steel-ingot",
  handleId: "willow-handle",
  level: 31,
  durationMs: 20_000,
  experiencePerAction: 30,
});
