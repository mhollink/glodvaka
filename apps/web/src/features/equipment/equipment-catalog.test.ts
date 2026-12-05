import {
  addInventoryItem,
  createInventory,
  type ItemDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame } from "@/test/fixtures/test-game";
import { getEquipmentOptions } from "./equipment-catalog";

const sword = {
  id: "sword",
  name: "Test Sword",
  stackable: false,
  category: "weapon",
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
  },
} satisfies ItemDefinition;

const restrictedSword = {
  ...sword,
  id: "restricted-sword",
  name: "Restricted Sword",
  category: "weapon",
  equipment: {
    ...sword.equipment,
    requirements: [{ skillId: "attack", level: 20 }],
  },
} satisfies ItemDefinition;

const shield = {
  id: "shield",
  name: "Test Shield",
  stackable: false,
  category: "armour",
  equipment: {
    kind: "wearable",
    slot: "off-hand",
  },
} satisfies ItemDefinition;

const items = {
  sword,
  shield,
  "restricted-sword": restrictedSword,
};

describe("Equipment catalog", () => {
  it("only includes owned items for the requested slot", () => {
    const { character } = createTestGame();

    const options = getEquipmentOptions(
      character,
      { items: { sword: 2, shield: 1 } },
      items,
      "main-hand",
    );

    expect(options.map((option) => option.item.id)).toEqual(["sword"]);
  });

  it("includes equipment from both storage sources", () => {
    const { character } = createTestGame();

    const options = getEquipmentOptions(
      {
        ...character,
        backpack: addInventoryItem(createInventory(4), sword, 1),
      },
      { items: { sword: 3 } },
      items,
      "main-hand",
    );

    expect(options).toMatchObject([
      {
        item: { id: "sword" },
        bankQuantity: 3,
        backpackQuantity: 1,
        equipped: false,
      },
    ]);
  });

  it("includes the currently equipped item", () => {
    const { character } = createTestGame();

    const options = getEquipmentOptions(
      {
        ...character,
        equipment: {
          "main-hand": "sword",
        },
      },
      { items: {} },
      items,
      "main-hand",
    );

    expect(options).toMatchObject([
      {
        item: { id: "sword" },
        equipped: true,
        bankQuantity: 0,
        backpackQuantity: 0,
      },
    ]);
  });

  it("retains equipment with unmet requirements", () => {
    const { character } = createTestGame();

    const options = getEquipmentOptions(
      character,
      { items: { "restricted-sword": 1 } },
      items,
      "main-hand",
    );

    expect(options).toMatchObject([
      {
        item: { id: "restricted-sword" },
        unmetRequirements: [{ skillId: "attack", level: 20 }],
      },
    ]);
  });
});
