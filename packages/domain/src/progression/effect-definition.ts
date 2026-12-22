export interface SetFlagEffect {
    readonly kind: "set-flag";
    readonly flagId: string;
}

export interface GiveItemEffect {
    readonly kind: "give-item";
    readonly itemId: string;
    readonly quantity: number;
}

export interface StartQuestEffect {
    readonly kind: "start-quest";
    readonly questId: string;
}

export interface CompleteQuestEffect {
    readonly kind: "complete-quest";
    readonly questId: string;
}

export interface CompleteObjectiveEffect {
    readonly kind: "complete-objective";
    readonly questId: string;
    readonly objectiveId: string;
}

export type EffectDefinition =
    | SetFlagEffect
    | GiveItemEffect
    | StartQuestEffect
    | CompleteObjectiveEffect
    | CompleteQuestEffect;
