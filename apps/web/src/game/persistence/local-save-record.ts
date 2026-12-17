import type { GameSave } from "@glodvaka/domain";
import type { SyncMetadata } from "@/features/cloud-save/sync-metadata";

export interface LocalSaveRecord {
    readonly format: "glodvaka-local-save-v1";
    readonly lineageId: string;
    readonly generation: number;
    readonly game: GameSave;
    readonly sync: SyncMetadata | null;
}

export function createLocalSaveRecord(
    game: GameSave,
): LocalSaveRecord {
    return {
        format: "glodvaka-local-save-v1",
        lineageId: crypto.randomUUID(),
        generation: 1,
        game,
        sync: null,
    };
}

export function isLocalSaveRecord(
    value: unknown,
): value is LocalSaveRecord {
    return (
        typeof value === "object" &&
        value !== null &&
        "format" in value &&
        value.format === "glodvaka-local-save-v1" &&
        "lineageId" in value &&
        typeof value.lineageId === "string" &&
        "generation" in value &&
        typeof value.generation === "number" &&
        Number.isSafeInteger(value.generation) &&
        value.generation > 0 &&
        "game" in value &&
        "sync" in value
    );
}