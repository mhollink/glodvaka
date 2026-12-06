export interface DialogueChoiceDefinition {
    readonly text: string;
    readonly nextNodeId: string;
}

export interface DialogueNodeDefinition {
    readonly text: string;
    readonly choices: readonly DialogueChoiceDefinition[];
}

export interface DialogueDefinition {
    readonly entryNodeId: string;
    readonly nodes: Readonly<
        Record<string, DialogueNodeDefinition>
    >;
}