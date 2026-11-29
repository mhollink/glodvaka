import type { GameContent } from "@runemark/content";
import {
  addInventoryItem,
  availableInventorySlots,
  type Character,
  type CombatActivityDefinition,
  type CombatFoodConfiguration,
  countBankItem,
  countInventoryItem,
  createInventory,
  maxHitpointsForCharacter,
  removeInventoryItem,
  withdrawBankItem,
} from "@runemark/domain";
import type { ActivityRuntime } from "../activities/shared/activity-runtime";
import { blockActivity } from "../activities/shared/activity-session";
import { incrementQuantity } from "../activities/shared/activity-summary";
import { guaranteedDrops } from "../loot/resolve-loot";
import { tryAddItems } from "../loot/store-loot";
import type { EncounterFood } from "./encounter";

type CombatRuntime = ActivityRuntime<CombatActivityDefinition>;

export function getCombatFoodCapacity(
  content: GameContent,
  activity: CombatActivityDefinition,
  backpackCapacity: number,
): number {
  const monster = content.monsters[activity.monsterId];

  if (!monster) {
    throw new Error(`Unknown monster: ${activity.monsterId}`);
  }

  const inventory = createInventory(backpackCapacity);
  const guaranteed = guaranteedDrops(monster.loot, content);

  const withLoot = tryAddItems(inventory, content, guaranteed);

  if (!withLoot) return 0;

  const reservedSlots = Math.max(
    1,
    backpackCapacity - availableInventorySlots(withLoot),
  );

  return Math.max(0, backpackCapacity - reservedSlots);
}

export function validateCombatFood(
  character: Character,
  activity: CombatActivityDefinition,
  configuration: CombatFoodConfiguration,
  content: GameContent,
): void {
  const item = content.items[configuration.itemId];
  const food = item?.consumable;

  if (
    !item ||
    item.stackable ||
    food?.kind !== "food" ||
    !Number.isSafeInteger(food.heals) ||
    food.heals <= 0
  ) {
    throw new Error("Invalid combat food item.");
  }

  const capacity = getCombatFoodCapacity(
    content,
    activity,
    character.backpack.capacity,
  );

  if (
    !Number.isSafeInteger(configuration.quantity) ||
    configuration.quantity < 1 ||
    configuration.quantity > capacity
  ) {
    throw new Error("Food quantity must leave enough space for combat loot.");
  }

  if (
    !Number.isSafeInteger(configuration.autoEatThreshold) ||
    configuration.autoEatThreshold < 1 ||
    configuration.autoEatThreshold >= maxHitpointsForCharacter(character)
  ) {
    throw new Error("Invalid auto-eat threshold.");
  }
}

export function getEncounterFood(
  runtime: CombatRuntime,
): EncounterFood | undefined {
  const configuration = runtime.session.food;

  if (!configuration) return undefined;

  const item = runtime.content.items[configuration.itemId];
  const food = item?.consumable;

  if (food?.kind !== "food") {
    throw new Error("Invalid configured combat food.");
  }

  return {
    quantity: countInventoryItem(
      runtime.character.backpack,
      configuration.itemId,
    ),
    heals: food.heals,
    autoEatThreshold: configuration.autoEatThreshold,
  };
}

export function consumeCombatFood(
  runtime: CombatRuntime,
  quantity: number,
): void {
  if (quantity === 0) return;

  const configuration = runtime.session.food;

  if (!configuration) {
    throw new Error("No combat food configured.");
  }

  runtime.character = {
    ...runtime.character,
    backpack: removeInventoryItem(
      runtime.character.backpack,
      configuration.itemId,
      quantity,
    ),
  };

  incrementQuantity(
    runtime.summary.itemsConsumed,
    configuration.itemId,
    quantity,
  );
}

export function restockCombatFood(runtime: CombatRuntime): void {
  const configuration = runtime.session.food;

  if (!configuration) return;

  const { itemId, quantity } = configuration;
  const item = runtime.content.items[itemId];

  if (item?.consumable?.kind !== "food") {
    throw new Error("Invalid configured combat food.");
  }

  const capacity = getCombatFoodCapacity(
    runtime.content,
    runtime.activity,
    runtime.character.backpack.capacity,
  );

  const available = countBankItem(runtime.bank, itemId);

  if (available === 0) {
    blockActivity(runtime, "OUT_OF_FOOD");
    return;
  }

  const withdrawQuantity = Math.min(quantity, available, capacity);

  if (withdrawQuantity === 0) {
    blockActivity(runtime, "INVENTORY_FULL");
    return;
  }

  const backpack = addInventoryItem(
    runtime.character.backpack,
    item,
    withdrawQuantity,
  );

  const bank = withdrawBankItem(runtime.bank, itemId, withdrawQuantity);

  runtime.character = {
    ...runtime.character,
    backpack,
  };

  runtime.bank = bank;
}
