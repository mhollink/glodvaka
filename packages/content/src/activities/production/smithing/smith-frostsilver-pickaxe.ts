import { createToolRecipe } from "./create-tool-recipe";

export const smithFrostsilverPickaxe = createToolRecipe({
  itemId: "frostsilver-pickaxe",
  name: "Frostsilver Pickaxe",
  ingotId: "frostsilver-ingot",
  handleId: "ironwood-handle",
  level: 61,
  durationMs: 20_000,
  experiencePerAction: 66,
});
