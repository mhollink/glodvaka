import { gameContent } from "@glodvaka/content";
import { advanceGame, executeCommand } from "@glodvaka/engine";
import { analyticsSink } from "@/analytics/posthog";
import { auth } from "@/features/auth/firebase";
import { getDeviceIdentity } from "@/features/cloud-save/device-identity";
import { createFirebaseCloudSaveApi } from "@/features/cloud-save/firebase-cloud-save-api";
import { createStartupSyncService } from "@/features/cloud-save/startup-sync-service";
import { createSyncController } from "@/features/cloud-save/sync-controller";
import { createSyncService } from "@/features/cloud-save/sync-service";
import { syncStore } from "@/features/cloud-save/sync-store";
import { isRecord } from "@/game/persistence/is-record.ts";
import { createIndexedDbSaveRepository } from "./persistence/indexed-db-save-repository";
import { createSaveManager } from "./persistence/save-manager";
import { reconcileGameSave } from "./persistence/save-reconciliation";
import { isGameSave } from "./persistence/save-validation";
import { createInitialGame } from "./runtime/create-initial-game";
import { createGameRuntime, type GameRuntime } from "./runtime/game-runtime";

export type GameApplication = ReturnType<typeof createGameApplication>;

export function createGameApplication() {
  const repository = createIndexedDbSaveRepository();
  const saveManager = createSaveManager(repository, gameContent);
  function getCurrentUid(): string | null {
    const user = auth.currentUser;

    return user?.emailVerified ? user.uid : null;
  }

  async function prepareLocalSave(): Promise<void> {
    if (await repository.loadRecord()) {
      return;
    }

    const game = await saveManager.load();

    if (game && !(await repository.loadRecord())) {
      await saveManager.save(game);
    }
  }

  async function flushLocalSave(): Promise<void> {
    await runtime.save();
    await saveManager.flush();

    const state = runtime.store.getState();

    if (state.status !== "ready" || state.storageError) {
      throw new Error("Unable to persist the current game.");
    }
  }

  const syncService = createSyncService({
    repository,
    getCurrentUid,

    createApi: (uid) => {
      const user = auth.currentUser;

      if (!user || user.uid !== uid || !user.emailVerified) {
        throw new Error("Authenticated account changed.");
      }

      return createFirebaseCloudSaveApi(user);
    },

    getDevice: getDeviceIdentity,
    flushLocalSave,
    createInitialGame,

    validateCloudSave: (cloud) => {
      if (
        !isRecord(cloud.save) ||
        cloud.save.schemaVersion !== cloud.schemaVersion
      ) {
        throw new Error("The cloud save is invalid or incompatible.");
      }

      const reconciled = reconcileGameSave(cloud.save, gameContent);

      if (!isGameSave(reconciled, gameContent)) {
        throw new Error("The cloud save is invalid or incompatible.");
      }

      return reconciled;
    },
  });

  const startupSync = createStartupSyncService({
    restoreAuthentication: () => auth.authStateReady(),
    getCurrentUid,
    prepareLocalSave,
    service: syncService,
    setStatus: (state) => syncStore.setState(state),
  });

  const runtime: GameRuntime = createGameRuntime({
    now: Date.now,
    advance: advanceGame,
    execute: executeCommand,
    createInitialGame,
    saveManager,
    analytics: analyticsSink,
    beforeInitialize: startupSync.initialize,
  });

  const synchronization = createSyncController({
    service: syncService,
    getCurrentUid,
    isOnline: () => navigator.onLine,
    flushLocalSave,
    reloadFromSave: runtime.reloadFromSave,
  });

  return {
    ...runtime,
    synchronization,
    flushLocalSave,
  };
}
