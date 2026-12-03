import { createToolRecipe } from "./create-tool-recipe";

export const smithSilversteelPickaxe = createToolRecipe({
  itemId: "silversteel-pickaxe",
  name: "Silversteel Pickaxe",
  ingotId: "silversteel-ingot",
  handleId: "pine-handle",
  level: 41,
  durationMs: 20_000,
  experiencePerAction: 39,
});
