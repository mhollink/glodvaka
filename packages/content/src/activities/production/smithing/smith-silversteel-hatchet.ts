import { createToolRecipe } from "./create-tool-recipe";

export const smithSilversteelHatchet = createToolRecipe({
  itemId: "silversteel-hatchet",
  name: "Silversteel Hatchet",
  ingotId: "silversteel-ingot",
  handleId: "pine-handle",
  level: 41,
  durationMs: 20_000,
  experiencePerAction: 39,
});
