import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import {
  selectCommandError,
  selectDismissCommandError,
  selectOfflineReport,
  selectStorageError,
  useGameStore,
} from "@/game";

export function GameNotifications() {
  const storageError = useGameStore(selectStorageError);
  const commandError = useGameStore(selectCommandError);
  const offlineReport = useGameStore(selectOfflineReport);

  const dismissCommandError = useGameStore(selectDismissCommandError);

  if (!storageError && !commandError && !offlineReport) {
    return null;
  }

  return (
    <Stack spacing={1} sx={{ mb: 2 }}>
      {storageError && (
        <Alert severity="warning">
          Your progress could not be saved: {storageError}
        </Alert>
      )}

      {commandError && (
        <Alert severity="error" onClose={dismissCommandError}>
          {commandError}
        </Alert>
      )}
    </Stack>
  );
}
