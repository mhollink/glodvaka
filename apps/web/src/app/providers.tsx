import Alert from "@mui/material/Alert";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { PostHogProvider } from "@posthog/react";
import posthog from "posthog-js";
import { type PropsWithChildren, useSyncExternalStore } from "react";
import { AuthProvider } from "@/features/auth/AuthProvider.tsx";
import { CelebrationProvider } from "@/features/celebrations/CelebrationProvider";
import { ConflictResolution } from "@/features/cloud-save/components/ConflictResolution";
import { SyncLifecycleController } from "@/features/cloud-save/components/SyncLifecycleController";
import { SyncContext } from "@/features/cloud-save/sync-context";
import { QuestCompletionNotifications } from "@/features/quests/QuestCompletionNotifications";
import { GameProvider } from "@/game";
import type { RuntimeCoordinator } from "@/game/runtime/ownership/runtime-coordinator";
import { PwaUpdatePrompt } from "@/pwa/PwaUpdatePrompt";
import { GameRuntimeController } from "./GameRuntimeController";
import { GameStateGate } from "./GameStateGate";
import { RuntimeOwnershipGate } from "./RuntimeOwnershipGate";
import { theme } from "./theme/theme";

type Props = PropsWithChildren<{
  readonly coordinator: RuntimeCoordinator;
}>;

export function AppProviders({ coordinator, children }: Props) {
  const ownership = useSyncExternalStore(
    coordinator.subscribe,
    coordinator.getSnapshot,
  );

  return (
    <AuthProvider>
      <PostHogProvider client={posthog}>
        <ThemeProvider theme={theme}>
          <CssBaseline />

          {ownership.status === "active" ? (
            <SyncContext.Provider value={ownership.runtime.synchronization}>
              <GameProvider
                store={ownership.runtime.store}
                onReset={ownership.runtime.reset}
                onFlushLocalSave={ownership.runtime.flushLocalSave}
              >
                <CelebrationProvider store={ownership.runtime.store}>
                  <GameRuntimeController runtime={ownership.runtime} />
                  <SyncLifecycleController runtime={ownership.runtime} />

                  {import.meta.env.PROD && (
                    <PwaUpdatePrompt
                      prepareUpdate={ownership.runtime.prepareHandover}
                    />
                  )}

                  {ownership.error && (
                    <Alert severity="error">{ownership.error}</Alert>
                  )}

                  <GameStateGate onReset={ownership.runtime.reset}>
                    <ConflictResolution />
                    <QuestCompletionNotifications
                      store={ownership.runtime.store}
                    >
                      {children}
                    </QuestCompletionNotifications>
                  </GameStateGate>
                </CelebrationProvider>
              </GameProvider>
            </SyncContext.Provider>
          ) : (
            <RuntimeOwnershipGate
              ownership={ownership}
              onPlayHere={() => {
                void coordinator.playHere();
              }}
            />
          )}
        </ThemeProvider>
      </PostHogProvider>
    </AuthProvider>
  );
}
