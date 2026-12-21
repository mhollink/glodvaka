import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import type { CloudBackup, CloudBackupMetadata } from "../cloud-save-types";
import type { SyncInspection } from "../sync-service";
import { useSync } from "../use-sync";
import { useSyncStore } from "../use-sync-store";
import { SaveSummary } from "./SaveSummary";

export function BackupSettings() {
  const synchronization = useSync();
  const status = useSyncStore((state) => state.status);
  const [items, setItems] = useState<CloudBackupMetadata[]>();
  const [more, setMore] = useState(false);
  const [preview, setPreview] = useState<{
    backup: CloudBackup;
    reviewed: SyncInspection;
  }>();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string>();
  const busy = working || status === "checking" || status === "syncing";

  async function load(beforeId?: number) {
    setWorking(true);
    setError(undefined);
    try {
      const page = await synchronization.listBackups(beforeId);
      setItems((previous) =>
        beforeId ? [...(previous ?? []), ...page] : page,
      );
      setMore(page.length === 50);
    } catch {
      setError("Unable to load backups.");
    } finally {
      setWorking(false);
    }
  }

  async function review(id: number) {
    setWorking(true);
    setError(undefined);
    try {
      const reviewed = await synchronization.review();
      if (
        !reviewed?.cloud ||
        !reviewed.local ||
        reviewed.decision === "account-mismatch"
      ) {
        throw new Error("No compatible active save.");
      }
      const backup = await synchronization.retrieveBackup(id);
      if (backup.saveId !== reviewed.cloud.saveId)
        throw new Error("Save changed.");
      setPreview({ backup, reviewed });
    } catch {
      setError("Unable to review this backup.");
    } finally {
      setWorking(false);
    }
  }

  async function restore() {
    if (
      !preview ||
      !window.confirm(
        "Restore this backup? Current progression will be backed up.",
      )
    )
      return;
    setWorking(true);
    try {
      await synchronization.restoreBackup(
        preview.reviewed,
        preview.backup.backupId,
      );
      setPreview(undefined);
      await load();
    } finally {
      setWorking(false);
    }
  }

  return (
    <Stack spacing={1}>
      <Typography variant="h6">Save backups</Typography>
      {error && <Alert severity="warning">{error}</Alert>}
      <Button variant="outlined" disabled={busy} onClick={() => void load()}>
        View save backups
      </Button>
      {items?.length === 0 && <Typography>No backups found.</Typography>}
      {items?.map((backup) => (
        <Stack
          key={backup.backupId}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="body2">
            {new Date(backup.createdAt).toLocaleString()} ·{" "}
            {backup.deviceName ?? "Unknown device"} ·{" "}
            {backup.reason.replaceAll("_", " ")}
          </Typography>
          <Button disabled={busy} onClick={() => void review(backup.backupId)}>
            Review
          </Button>
        </Stack>
      ))}
      {more && (
        <Button
          disabled={busy}
          onClick={() => void load(items?.at(-1)?.backupId)}
        >
          Load older backups
        </Button>
      )}
      <Dialog
        open={Boolean(preview)}
        onClose={() => !busy && setPreview(undefined)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Restore previous progression</DialogTitle>
        <DialogContent>
          {preview && (
            <SaveSummary
              title="Backup"
              device={preview.backup.deviceName ?? "Unknown device"}
              savedAt={preview.backup.createdAt}
              save={preview.backup.save}
            />
          )}
          <Typography sx={{ mt: 2 }}>
            Current cloud and independent local progression will be backed up
            before restoration.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button disabled={busy} onClick={() => setPreview(undefined)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={busy}
            onClick={() => void restore()}
          >
            Restore backup
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
