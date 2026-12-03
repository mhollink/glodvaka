import { createToolRecipe } from "./create-tool-recipe";

export const smithIronHatchet = createToolRecipe({
  itemId: "iron-hatchet",
  name: "Iron Hatchet",
  ingotId: "iron-ingot",
  handleId: "oak-handle",
  level: 16,
  durationMs: 20_000,
  experiencePerAction: 20,
});
