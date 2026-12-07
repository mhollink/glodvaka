import { createToolRecipe } from "./create-tool-recipe";

export const smithBrassPickaxe = createToolRecipe({
  itemId: "brass-pickaxe",
  name: "Brass Pickaxe",
  ingotId: "brass-ingot",
  handleId: "birch-handle",
  level: 1,
  durationMs: 30_000,
  experiencePerAction: 21,
});
