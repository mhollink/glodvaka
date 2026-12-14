import type { ItemDefinition } from "@glodvaka/domain";

export const elderberries = {
  value: 5,
  id: "elderberries",
  category: "berry",
  tier: 1,
  description:
    "Dark berries gathered from old hedgerows, better treated with patience than haste.",
  name: "Elderberries",
  stackable: false,
  icon: { name: "berries", color: "#A17BBF" },
} satisfies ItemDefinition;
