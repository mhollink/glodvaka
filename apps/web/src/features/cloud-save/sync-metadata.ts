export interface SyncMetadata {
  readonly ownerUid: string;
  readonly saveId: number;
  readonly revision: number;
  readonly syncedGeneration: number;
  readonly lastSyncedAt: string;
}
