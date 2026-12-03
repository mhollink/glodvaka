import { createToolRecipe } from "./create-tool-recipe";

export const smithFrostsilverHatchet = createToolRecipe({
  itemId: "frostsilver-hatchet",
  name: "Frostsilver Hatchet",
  ingotId: "frostsilver-ingot",
  handleId: "ironwood-handle",
  level: 61,
  durationMs: 20_000,
  experiencePerAction: 66,
});
