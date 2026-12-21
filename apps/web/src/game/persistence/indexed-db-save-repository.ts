import type { GameSave } from "@glodvaka/domain";
import { createStore, del, get, update } from "idb-keyval";
import type { SyncMetadata } from "@/features/cloud-save/sync-metadata";
import {
  createLocalSaveRecord,
  isLocalSaveRecord,
  type LocalSaveRecord,
} from "./local-save-record";
import type { GameSaveRepository } from "./save-repository";

const DATABASE_NAME = "glodvaka";
const STORE_NAME = "saves";
const SAVE_KEY = "primary";

export function createIndexedDbSaveRepository(databaseName = DATABASE_NAME) {
  let store: ReturnType<typeof createStore> | undefined;

  function getStore() {
    store ??= createStore(databaseName, STORE_NAME);
    return store;
  }

  async function load(): Promise<unknown> {
    const value = await get<unknown>(SAVE_KEY, getStore());

    return isLocalSaveRecord(value) ? value.game : value;
  }

  async function loadRecord(): Promise<LocalSaveRecord | null> {
    const value = await get<unknown>(SAVE_KEY, getStore());

    return isLocalSaveRecord(value) ? value : null;
  }

  async function save(game: GameSave): Promise<void> {
    await update<unknown>(
      SAVE_KEY,
      (current) => {
        if (!isLocalSaveRecord(current)) {
          return createLocalSaveRecord(game);
        }

        if (JSON.stringify(current.game) === JSON.stringify(game)) {
          return current;
        }

        return {
          ...current,
          game,
          generation: current.generation + 1,
        } satisfies LocalSaveRecord;
      },
      getStore(),
    );
  }

  async function acknowledgeSync(
    snapshot: LocalSaveRecord,
    metadata: SyncMetadata,
    assertCanAcknowledge?: () => void,
  ): Promise<void> {
    await update<unknown>(
      SAVE_KEY,
      (current) => {
        if (
          !isLocalSaveRecord(current) ||
          current.lineageId !== snapshot.lineageId ||
          current.generation < snapshot.generation ||
          current.sync?.ownerUid !== snapshot.sync?.ownerUid ||
          current.sync?.saveId !== snapshot.sync?.saveId ||
          current.sync?.revision !== snapshot.sync?.revision
        ) {
          throw new Error("Local save changed during synchronization.");
        }

        assertCanAcknowledge?.();

        return {
          ...current,
          sync: metadata,
        } satisfies LocalSaveRecord;
      },
      getStore(),
    );
  }

  async function replace(
    expected: LocalSaveRecord | null,
    replacement: LocalSaveRecord,
    assertCanReplace?: () => void,
  ): Promise<void> {
    await update<unknown>(
      SAVE_KEY,
      (current) => {
        const matches = expected
          ? isLocalSaveRecord(current) &&
            current.lineageId === expected.lineageId &&
            current.generation === expected.generation &&
            current.sync?.revision === expected.sync?.revision &&
            current.sync?.saveId === expected.sync?.saveId &&
            current.sync?.ownerUid === expected.sync?.ownerUid
          : current === undefined;

        if (!matches) {
          throw new Error("Local save changed before replacement.");
        }

        assertCanReplace?.();

        return replacement;
      },
      getStore(),
    );
  }

  return {
    load,
    save,
    loadRecord,
    acknowledgeSync,
    replace,

    remove: async () => del(SAVE_KEY, getStore()),
  } satisfies IndexedDbSaveRepository;
}

export interface IndexedDbSaveRepository extends GameSaveRepository {
  loadRecord(): Promise<LocalSaveRecord | null>;

  acknowledgeSync(
    snapshot: LocalSaveRecord,
    metadata: SyncMetadata,
    assertCanAcknowledge?: () => void,
  ): Promise<void>;

  replace(
    expected: LocalSaveRecord | null,
    replacement: LocalSaveRecord,
    assertCanReplace?: () => void,
  ): Promise<void>;
}
