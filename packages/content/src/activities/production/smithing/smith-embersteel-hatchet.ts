import { createToolRecipe } from "./create-tool-recipe";

export const smithEmbersteelHatchet = createToolRecipe({
  itemId: "embersteel-hatchet",
  name: "Embersteel Hatchet",
  ingotId: "embersteel-ingot",
  handleId: "elderwood-handle",
  level: 76,
  durationMs: 20_000,
  experiencePerAction: 98,
});
