import { createToolRecipe } from "./create-tool-recipe";

export const smithBlackIronPickaxe = createToolRecipe({
  itemId: "black-iron-pickaxe",
  name: "Black Iron Pickaxe",
  ingotId: "black-iron-ingot",
  handleId: "yew-handle",
  level: 51,
  durationMs: 20_000,
  experiencePerAction: 51,
});
