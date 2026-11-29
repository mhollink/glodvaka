import type { ItemId } from "../items/item-definition";

export interface CombatFoodConfiguration {
  readonly itemId: ItemId;
  readonly quantity: number;
  readonly autoEatThreshold: number;
}
