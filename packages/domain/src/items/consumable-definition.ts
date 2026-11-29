export interface FoodDefinition {
    readonly kind: "food";
    readonly heals: number;
}

export type ConsumableDefinition = FoodDefinition;