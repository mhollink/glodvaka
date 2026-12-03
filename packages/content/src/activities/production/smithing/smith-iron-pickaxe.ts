import { createToolRecipe } from "./create-tool-recipe";

export const smithIronPickaxe = createToolRecipe({
  itemId: "iron-pickaxe",
  name: "Iron Pickaxe",
  ingotId: "iron-ingot",
  handleId: "oak-handle",
  level: 16,
  durationMs: 20_000,
  experiencePerAction: 20,
});
