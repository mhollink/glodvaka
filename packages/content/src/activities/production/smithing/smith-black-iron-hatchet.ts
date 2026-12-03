import { createToolRecipe } from "./create-tool-recipe";

export const smithBlackIronHatchet = createToolRecipe({
  itemId: "black-iron-hatchet",
  name: "Black Iron Hatchet",
  ingotId: "black-iron-ingot",
  handleId: "yew-handle",
  level: 51,
  durationMs: 20_000,
  experiencePerAction: 51,
});
