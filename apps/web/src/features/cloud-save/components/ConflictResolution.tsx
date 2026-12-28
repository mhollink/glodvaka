import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { useAuth } from "@/features/auth/use-auth";
import type { ConflictChoice } from "../cloud-save-types";
import {
  getQuestProgressDifferences,
  getSavePreview,
} from "../save-comparison-model";
import type { SyncInspection } from "../sync-service";
import { useSync } from "../use-sync";
import { useSyncStore } from "../use-sync-store";
import { QuestProgressDifferences } from "./QuestProgressDifferences";
import { SaveSummary } from "./SaveSummary";

export function ConflictResolution() {
  const { user } = useAuth();
  if (!user?.emailVerified) return null;
  return <ConflictPrompt key={user.uid} />;
}

function ConflictPrompt() {
  const synchronization = useSync();
  const status = useSyncStore((state) => state.status);
  const decision = useSyncStore((state) => state.decision);
  const [reviewed, setReviewed] = useState<SyncInspection>();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string>();
  const busy = working || status === "checking" || status === "syncing";

  async function review() {
    setWorking(true);
    setError(undefined);
    try {
      const result = await synchronization.review();
      if (result?.decision === "conflict" && result.local && result.cloud) {
        setReviewed(result);
      } else {
        setError("Unable to compare saves. Check cloud progression again.");
      }
    } finally {
      setWorking(false);
    }
  }

  async function resolve(choice: ConflictChoice) {
    if (!reviewed) return;
    if (
      !window.confirm(
        `Continue with the ${choice} save? The discarded save will be backed up.`,
      )
    )
      return;
    setWorking(true);
    try {
      await synchronization.resolve(reviewed, choice);
      setReviewed(undefined);
    } finally {
      setWorking(false);
    }
  }

  if (!reviewed && decision !== "conflict" && !working) return null;

  const localGame = reviewed?.local
    ? getSavePreview(reviewed.local.game)
    : undefined;
  const cloudGame = reviewed?.cloud
    ? getSavePreview(reviewed.cloud.save)
    : undefined;

  return (
    <>
      <Alert
        severity="error"
        variant="filled"
        sx={{
          borderRadius: 0,
        }}
        action={
          <Button
            color="inherit"
            size="small"
            disabled={busy}
            onClick={() => void review()}
          >
            Compare saves
          </Button>
        }
      >
        {error ??
          "Independent saves detected. Cloud synchronization is paused."}
      </Alert>
      <Dialog
        open={Boolean(reviewed)}
        onClose={() => !busy && setReviewed(undefined)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Choose your progression</DialogTitle>
        <DialogContent>
          {reviewed?.local && reviewed.cloud && (
            <Stack spacing={2}>
              <Typography>
                Choose one save to continue. Changes on this device since this
                preview are included if you keep it. The other save will be
                backed up.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <SaveSummary
                  title="Local save"
                  device="This device"
                  game={localGame}
                />
                <SaveSummary
                  title="Cloud save"
                  device={reviewed.cloud.deviceName ?? "Cloud device"}
                  game={cloudGame}
                  savedAt={reviewed.cloud.updatedAt}
                />
              </Stack>
              {localGame && cloudGame && (
                <QuestProgressDifferences
                  differences={getQuestProgressDifferences(
                    localGame,
                    cloudGame,
                  )}
                />
              )}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="outlined"
                  disabled={busy}
                  onClick={() => void resolve("local")}
                  fullWidth
                >
                  Continue local save
                </Button>
                <Button
                  variant="contained"
                  disabled={busy}
                  onClick={() => void resolve("cloud")}
                  fullWidth
                >
                  Continue cloud save
                </Button>
              </Stack>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button disabled={busy} onClick={() => setReviewed(undefined)}>
            Decide later
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
