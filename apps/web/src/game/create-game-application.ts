import { gameContent } from "@glodvaka/content";
import { advanceGame, executeCommand } from "@glodvaka/engine";
import { analyticsSink } from "@/analytics/posthog";
import { auth } from "@/features/auth/firebase";
import { createFirebaseCloudSaveApi } from "@/features/cloud-save/firebase-cloud-save-api";
import { createStartupSyncService } from "@/features/cloud-save/startup-sync-service";
import { syncStore } from "@/features/cloud-save/sync-store";
import { createIndexedDbSaveRepository } from "./persistence/indexed-db-save-repository";
import { createSaveManager } from "./persistence/save-manager";
import { createInitialGame } from "./runtime/create-initial-game";
import { createGameRuntime } from "./runtime/game-runtime";
import { createSyncService } from "@/features/cloud-save/sync-service";
import { createSyncController } from "@/features/cloud-save/sync-controller";
import { getDeviceIdentity } from "@/features/cloud-save/device-identity";

export type GameApplication =
    ReturnType<typeof createGameApplication>;

export function createGameApplication() {
  const repository = createIndexedDbSaveRepository();
  const saveManager = createSaveManager(repository, gameContent);
  const startupSync = createStartupSyncService({
    restoreAuthentication: async () => {
      await auth.authStateReady();
      return auth.currentUser;
    },

    getCurrentUid: () => auth.currentUser?.uid ?? null,
    loadLocalSave: () => repository.load(),
    retrieveCloudSave: async (uid, signal) => {
      const user = auth.currentUser;

      if (!user || user.uid !== uid) {
        throw new Error("Authenticated account changed.");
      }

      const api = createFirebaseCloudSaveApi(user);

      return api.retrieve(signal);
    },

    setStatus: (state) => syncStore.setState(state),
  });


  const runtime = createGameRuntime({
    now: Date.now,
    advance: advanceGame,
    execute: executeCommand,
    createInitialGame,
    saveManager,
    analytics: analyticsSink,

    beforeInitialize: startupSync.initialize,
  });

  const syncService = createSyncService({
    repository,

    getCurrentUid: () => {
      const user = auth.currentUser;

      return user?.emailVerified
          ? user.uid
          : null;
    },

    createApi: (uid) => {
      const user = auth.currentUser;

      if (!user || user.uid !== uid) {
        throw new Error("Authenticated account changed.");
      }

      return createFirebaseCloudSaveApi(user);
    },

    getDevice: getDeviceIdentity,

    flushLocalSave: async () => {
      await runtime.save();
      await saveManager.flush();

      const state = runtime.store.getState();

      if (state.status !== "ready" || state.storageError) {
        throw new Error("Unable to persist the current game.");
      }
    },
  });

  const synchronization = createSyncController(syncService);

  return {
    ...runtime,
    synchronization,
  };
}
