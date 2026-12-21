import type { GameSave } from "@glodvaka/domain";

export interface CloudSaveMetadata {
  readonly saveId: number;
  readonly revision: number;
  readonly schemaVersion: number;
  readonly deviceId: string;
  readonly deviceName: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CloudSave extends CloudSaveMetadata {
  readonly save: unknown;
}

export interface CloudSaveUpdate {
  readonly saveId: number | null;
  readonly baseRevision: number | null;
  readonly schemaVersion: number;
  readonly deviceId: string;
  readonly deviceName: string | null;
  readonly save: GameSave;
}

export interface CloudSaveConflict {
  readonly error: "save_conflict";
  readonly currentSaveId: number | null;
  readonly currentRevision: number | null;
}

export type ConflictChoice = "local" | "cloud";

export interface CloudBackupMetadata {
  readonly backupId: number;
  readonly saveId: number;
  readonly revision: number | null;
  readonly schemaVersion: number;
  readonly deviceId: string | null;
  readonly deviceName: string | null;
  readonly reason: string;
  readonly createdAt: string;
}

export interface CloudBackup extends CloudBackupMetadata {
  readonly save: unknown;
}
