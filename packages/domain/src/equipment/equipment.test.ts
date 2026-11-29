import { describe, expect, it } from "vitest";
import { type Character, createCharacter } from "../character/character";
import {
  addInventoryItem,
  createInventory,
  InventoryCapacityError,
} from "../inventory/inventory";
import type { ItemDefinition } from "../items/item-definition";
import { equipItem, unequipItem } from "./equipment";

const sword = {
  id: "sword",
  name: "Test Sword",
  stackable: false,
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
  },
} satisfies ItemDefinition;

const greatsword = {
  id: "greatsword",
  name: "Test Greatsword",
  stackable: false,
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_000,
  },
} satisfies ItemDefinition;

const shield = {
  id: "shield",
  name: "Test Shield",
  stackable: false,
  equipment: {
    kind: "wearable",
    slot: "off-hand",
  },
} satisfies ItemDefinition;

const axe = {
  id: "axe",
  name: "Test Axe",
  stackable: false,
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
  },
} satisfies ItemDefinition;

const ore = {
  id: "ore",
  name: "Test Ore",
  stackable: false,
} satisfies ItemDefinition;

const restrictedSword = {
  ...sword,
  id: "restricted-sword",
  equipment: {
    ...sword.equipment,
    requirements: [{ skillId: "attack", level: 10 }],
  },
} satisfies ItemDefinition;

const items: Readonly<Record<string, ItemDefinition>> = Object.fromEntries(
  [sword, greatsword, shield, axe, ore, restrictedSword].map((item) => [
    item.id,
    item,
  ]),
);

function characterWithItems(
  capacity: number,
  definitions: readonly ItemDefinition[],
): Character {
  const character = createCharacter({
    id: "test-character",
    name: "Test Character",
    locationId: "test-town",
    skills: [],
  });

  return {
    ...character,
    backpack: definitions.reduce(
      (inventory, item) => addInventoryItem(inventory, item, 1),
      createInventory(capacity),
    ),
  };
}

describe("Equipment", () => {
  it("creates a character without equipment", () => {
    const character = characterWithItems(4, []);

    expect(character.equipment).toEqual({});
  });

  it("equips an item from the backpack", () => {
    const character = characterWithItems(4, [sword]);

    const updated = equipItem(character, sword.id, items);

    expect(updated.equipment).toEqual({
      "main-hand": sword.id,
    });

    expect(updated.backpack.slots).toEqual([]);
  });

  it("returns an unequipped item to the backpack", () => {
    const character = equipItem(
      characterWithItems(4, [sword]),
      sword.id,
      items,
    );

    const updated = unequipItem(character, "main-hand", items);

    expect(updated.equipment).toEqual({});

    expect(updated.backpack.slots).toEqual([{ itemId: sword.id, quantity: 1 }]);
  });

  it("replaces equipment when the backpack is full", () => {
    const character = equipItem(
      characterWithItems(1, [sword]),
      sword.id,
      items,
    );

    const withReplacement = {
      ...character,
      backpack: addInventoryItem(character.backpack, greatsword, 1),
    };

    const updated = equipItem(withReplacement, greatsword.id, items);

    expect(updated.equipment["main-hand"]).toBe(greatsword.id);

    expect(updated.backpack.slots).toEqual([{ itemId: sword.id, quantity: 1 }]);
  });

  it("equips a weapon and shield together", () => {
    let character = characterWithItems(4, [sword, shield]);

    character = equipItem(character, sword.id, items);
    character = equipItem(character, shield.id, items);

    expect(character.equipment).toEqual({
      "main-hand": sword.id,
      "off-hand": shield.id,
    });
  });

  it("removes both hand items when equipping a two-handed weapon", () => {
    let character = characterWithItems(4, [sword, shield, greatsword]);

    character = equipItem(character, sword.id, items);
    character = equipItem(character, shield.id, items);
    character = equipItem(character, greatsword.id, items);

    expect(character.equipment).toEqual({
      "main-hand": greatsword.id,
    });

    expect(character.backpack.slots).toEqual([
      { itemId: sword.id, quantity: 1 },
      { itemId: shield.id, quantity: 1 },
    ]);
  });

  it("removes a two-handed weapon when equipping a shield", () => {
    let character = characterWithItems(4, [greatsword, shield]);

    character = equipItem(character, greatsword.id, items);

    character = equipItem(character, shield.id, items);

    expect(character.equipment).toEqual({
      "off-hand": shield.id,
    });

    expect(character.backpack.slots).toEqual([
      { itemId: greatsword.id, quantity: 1 },
    ]);
  });

  it("allows tools alongside combat equipment", () => {
    let character = characterWithItems(4, [sword, shield, axe]);

    character = equipItem(character, sword.id, items);
    character = equipItem(character, shield.id, items);
    character = equipItem(character, axe.id, items);

    expect(character.equipment).toEqual({
      "main-hand": sword.id,
      "off-hand": shield.id,
      tool: axe.id,
    });

    expect(character.backpack.slots).toEqual([]);
  });

  it("rejects non-equipment items", () => {
    const character = characterWithItems(4, [ore]);

    expect(() => equipItem(character, ore.id, items)).toThrow(
      "cannot be equipped",
    );
  });

  it("rejects equipment not owned by the player", () => {
    const character = characterWithItems(4, []);

    expect(() => equipItem(character, sword.id, items)).toThrow(
      "Not enough items",
    );
  });

  it("enforces equipment skill requirements", () => {
    const character = characterWithItems(4, [restrictedSword]);

    expect(() => equipItem(character, restrictedSword.id, items)).toThrow(
      "Skill requirements not met",
    );
  });

  it("rejects unequipping into a full backpack", () => {
    let character = characterWithItems(1, [sword]);

    character = equipItem(character, sword.id, items);

    character = {
      ...character,
      backpack: addInventoryItem(character.backpack, ore, 1),
    };

    expect(() => unequipItem(character, "main-hand", items)).toThrow(
      InventoryCapacityError,
    );
  });

  it("preserves the character after a failed equipment replacement", () => {
    let character = characterWithItems(2, [sword, shield]);

    character = equipItem(character, sword.id, items);
    character = equipItem(character, shield.id, items);

    character = {
      ...character,
      backpack: addInventoryItem(
        addInventoryItem(character.backpack, greatsword, 1),
        ore,
        1,
      ),
    };

    const original = structuredClone(character);

    expect(() => equipItem(character, greatsword.id, items)).toThrow(
      InventoryCapacityError,
    );

    expect(character).toEqual(original);
  });
});
