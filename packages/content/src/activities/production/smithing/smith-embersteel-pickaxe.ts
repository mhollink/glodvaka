import { createToolRecipe } from "./create-tool-recipe";

export const smithEmbersteelPickaxe = createToolRecipe({
  itemId: "embersteel-pickaxe",
  name: "Embersteel Pickaxe",
  ingotId: "embersteel-ingot",
  handleId: "elderwood-handle",
  level: 76,
  durationMs: 20_000,
  experiencePerAction: 98,
});
