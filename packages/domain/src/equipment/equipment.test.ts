import { describe, expect, it } from "vitest";
import { createBankStorage } from "../bank/bank";
import { type Character, createCharacter } from "../character/character";
import {
  addInventoryItem,
  createInventory,
  InventoryCapacityError,
} from "../inventory/inventory";
import type { ItemDefinition } from "../items/item-definition";
import { equipItemAtBank, unequipItemAtBank } from "./bank-equipment";
import { equipItem, unequipItem } from "./equipment";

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

const greatsword = {
  id: "greatsword",
  name: "Test Greatsword",
  stackable: false,
  category: "weapon",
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
  category: "armour",
  equipment: {
    kind: "wearable",
    slot: "off-hand",
  },
} satisfies ItemDefinition;

const axe = {
  id: "axe",
  name: "Test Axe",
  category: "tool",
  stackable: false,
  equipment: {
    kind: "tool",
    slot: "hatchet",
    skillId: "woodcutting",
    tier: 1,
  },
} satisfies ItemDefinition;

const improvedAxe = {
  ...axe,
  id: "improved-axe",
  equipment: { ...axe.equipment, tier: 2 },
} satisfies ItemDefinition;

const pickaxe = {
  ...axe,
  id: "pickaxe",
  name: "Test Pickaxe",
  equipment: { ...axe.equipment, slot: "pickaxe", skillId: "mining" },
} satisfies ItemDefinition;

const fishingRod = {
  ...axe,
  id: "fishing-rod",
  name: "Test Fishing Rod",
  equipment: { ...axe.equipment, slot: "fishing-rod", skillId: "fishing" },
} satisfies ItemDefinition;

const ore = {
  id: "ore",
  name: "Test Ore",
  stackable: false,
  category: "ore",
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
  [
    sword,
    greatsword,
    shield,
    axe,
    improvedAxe,
    pickaxe,
    fishingRod,
    ore,
    restrictedSword,
  ].map((item) => [item.id, item]),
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

  it("equips all three tools alongside combat equipment", () => {
    const definitions = [sword, shield, axe, pickaxe, fishingRod];
    let character = characterWithItems(definitions.length, definitions);

    for (const item of definitions) {
      character = equipItem(character, item.id, items);
    }

    expect(character.equipment).toEqual({
      "main-hand": sword.id,
      "off-hand": shield.id,
      hatchet: axe.id,
      pickaxe: pickaxe.id,
      "fishing-rod": fishingRod.id,
    });
    expect(character.backpack.slots).toEqual([]);

    const updated = unequipItem(character, "pickaxe", items);

    expect(updated.equipment).toEqual({
      "main-hand": sword.id,
      "off-hand": shield.id,
      hatchet: axe.id,
      "fishing-rod": fishingRod.id,
    });
    expect(updated.backpack.slots).toEqual([
      { itemId: pickaxe.id, quantity: 1 },
    ]);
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

describe("Bank equipment", () => {
  it("equips an item directly from the bank", () => {
    const character = characterWithItems(1, [ore]);

    const result = equipItemAtBank(
      character,
      { items: { [sword.id]: 1 } },
      sword.id,
      items,
      "bank",
    );

    expect(result.character.equipment).toEqual({
      "main-hand": sword.id,
    });

    expect(result.character.backpack).toEqual(character.backpack);

    expect(result.bank.items).toEqual({});
  });

  it("equips directly from the backpack", () => {
    const character = characterWithItems(1, [sword]);

    const result = equipItemAtBank(
      character,
      createBankStorage(),
      sword.id,
      items,
      "backpack",
    );

    expect(result.character.equipment).toEqual({
      "main-hand": sword.id,
    });

    expect(result.character.backpack.slots).toEqual([]);
  });

  it("returns displaced equipment to the bank", () => {
    const initial = characterWithItems(2, [ore, ore]);

    const character = {
      ...initial,
      equipment: {
        "main-hand": sword.id,
        "off-hand": shield.id,
      },
    };

    const result = equipItemAtBank(
      character,
      { items: { [greatsword.id]: 1 } },
      greatsword.id,
      items,
      "bank",
    );

    expect(result.character.equipment).toEqual({
      "main-hand": greatsword.id,
    });

    expect(result.bank.items).toEqual({
      [sword.id]: 1,
      [shield.id]: 1,
    });

    expect(result.character.backpack).toEqual(character.backpack);
  });

  it("unequips into the bank with a full backpack", () => {
    const character = {
      ...characterWithItems(1, [ore]),
      equipment: {
        "main-hand": sword.id,
      },
    };

    const result = unequipItemAtBank(
      character,
      createBankStorage(),
      "main-hand",
    );

    expect(result.character.equipment).toEqual({});

    expect(result.bank.items).toEqual({
      [sword.id]: 1,
    });

    expect(result.character.backpack).toEqual(character.backpack);
  });

  it("replaces only the matching tool and returns the old tool to the bank", () => {
    const character: Character = {
      ...characterWithItems(1, [ore]),
      equipment: {
        "main-hand": sword.id,
        "off-hand": shield.id,
        hatchet: axe.id,
        pickaxe: pickaxe.id,
        "fishing-rod": fishingRod.id,
      },
    };
    const bank = { items: { [improvedAxe.id]: 2 } };

    const result = equipItemAtBank(
      character,
      bank,
      improvedAxe.id,
      items,
      "bank",
    );

    expect(result.character.equipment).toEqual({
      ...character.equipment,
      hatchet: improvedAxe.id,
    });
    expect(result.bank.items).toEqual({
      [improvedAxe.id]: 1,
      [axe.id]: 1,
    });
    expect(result.character.backpack).toEqual(character.backpack);
  });

  it("unequips only the selected tool into the bank", () => {
    const character: Character = {
      ...characterWithItems(1, [ore]),
      equipment: {
        hatchet: axe.id,
        pickaxe: pickaxe.id,
        "fishing-rod": fishingRod.id,
      },
    };

    const result = unequipItemAtBank(
      character,
      { items: { [fishingRod.id]: 1 } },
      "fishing-rod",
    );

    expect(result.character.equipment).toEqual({
      hatchet: axe.id,
      pickaxe: pickaxe.id,
    });
    expect(result.bank.items).toEqual({ [fishingRod.id]: 2 });
    expect(result.character.backpack).toEqual(character.backpack);
  });

  it("rejects unavailable items in the selected source", () => {
    const character = characterWithItems(1, [sword]);

    expect(() =>
      equipItemAtBank(character, createBankStorage(), sword.id, items, "bank"),
    ).toThrow("Not enough items in bank");
  });

  it("does not consume another copy of equipped equipment", () => {
    const character = {
      ...characterWithItems(1, []),
      equipment: {
        "main-hand": sword.id,
      },
    };

    const bank = {
      items: {
        [sword.id]: 2,
      },
    };

    const result = equipItemAtBank(character, bank, sword.id, items);

    expect(result.character).toBe(character);
    expect(result.bank).toBe(bank);
  });

  it("does not bypass equipment skill requirements", () => {
    const character = characterWithItems(1, []);

    expect(() =>
      equipItemAtBank(
        character,
        { items: { [restrictedSword.id]: 1 } },
        restrictedSword.id,
        items,
      ),
    ).toThrow("Skill requirements not met");
  });
});
