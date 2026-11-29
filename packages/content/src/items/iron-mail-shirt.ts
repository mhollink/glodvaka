import type { ItemDefinition } from "@runemark/domain";

export const ironMailShirt = {
  id: "iron-mail-shirt",
  name: "Iron Mail Shirt",
  stackable: false,
  icon: { name: "mail", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: {
        melee: 15,
        ranged: 10,
        magic: -4,
      },
    },
    requirements: [
      {skillId: "defense", level: 15}
    ]
  }
} satisfies ItemDefinition;
