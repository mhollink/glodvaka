import { createToolRecipe } from "./create-tool-recipe";

export const smithSteelPickaxe = createToolRecipe({
  itemId: "steel-pickaxe",
  name: "Steel Pickaxe",
  ingotId: "steel-ingot",
  handleId: "willow-handle",
  level: 31,
  durationMs: 20_000,
  experiencePerAction: 30,
});
