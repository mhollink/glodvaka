import { useRegisterSW } from "virtual:pwa-register/react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { useState } from "react";

interface Props {
  readonly prepareUpdate: () => Promise<void>;
}

export function PwaUpdatePrompt({ prepareUpdate }: Props) {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string>();

  async function applyUpdate(): Promise<void> {
    setUpdating(true);
    setError(undefined);

    try {
      await prepareUpdate();
      await updateServiceWorker(true);
    } catch {
      setError("Unable to apply the update safely.");
      setUpdating(false);
    }
  }

  return (
    <>
      <Snackbar
        open={offlineReady && !needRefresh}
        autoHideDuration={6000}
        onClose={() => setOfflineReady(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setOfflineReady(false)}
        >
          GLÓÐVAKA is ready to play offline.
        </Alert>
      </Snackbar>

      <Snackbar
        open={needRefresh}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity={error ? "error" : "info"}
          variant="filled"
          action={
            <>
              <Button
                color="inherit"
                size="small"
                disabled={updating}
                onClick={() => setNeedRefresh(false)}
              >
                Later
              </Button>

              <Button
                color="inherit"
                size="small"
                disabled={updating}
                onClick={() => void applyUpdate()}
              >
                {updating ? "Updating..." : "Update"}
              </Button>
            </>
          }
        >
          {error ?? "A new version of GLÓÐVAKA is available."}
        </Alert>
      </Snackbar>
    </>
  );
}
