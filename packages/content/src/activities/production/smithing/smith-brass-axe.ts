import { createToolRecipe } from "./create-tool-recipe";

export const smithBrassAxe = createToolRecipe({
  itemId: "brass-axe",
  durationMs: 30_000,
  experiencePerAction: 21,
  handleId: "birch-handle",
  ingotId: "brass-ingot",
  level: 3,
  name: "Brass Hatchet",
});
