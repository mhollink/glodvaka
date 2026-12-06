import type { DialogueDefinition } from "./dialogue-definition";

export interface NpcDefinition {
    readonly id: string;
    readonly name: string;
    readonly title: string;
    readonly description: string;
    readonly nodeId: string;
    readonly dialogue: DialogueDefinition;
}