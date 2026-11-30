import { FormHelperText } from "@mui/material";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import {
  analyticsAvailable,
  analyticsEnabled,
  setAnalyticsEnabled,
} from "./posthog";
import { useScreenView } from "./use-screen-view";

export function AnalyticsSettings() {
  const [enabled, setEnabled] = useState(() => analyticsEnabled());
  const [error, setError] = useState(false);
  useScreenView("settings");

  function changeConsent(checked: boolean): void {
    try {
      setAnalyticsEnabled(checked);

      const actual = analyticsEnabled();

      setEnabled(actual);
      setError(actual !== checked);
    } catch {
      setError(true);
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h1">
        Settings
      </Typography>

      <Divider />

      <Typography variant="h6" component="h2">
        Privacy
      </Typography>

      <Stack
        direction={{ sx: "column", md: "row" }}
        sx={{ justifyContent: "space-between" }}
      >
        <Box>
          <Typography sx={{ fontWeight: 700 }}>
            Share gameplay analytics
          </Typography>
          <Typography color="textSecondary" sx={{ maxWidth: "90ch" }}>
            Help improve GLÓÐVAKA by sharing limited gameplay statistics,
            activity popularity and offline progression. Analytics does not use
            tracking cookies or collect your save files.
          </Typography>
        </Box>
        <FormControlLabel
          label="Share gameplay analytics"
          control={
            <Switch
              disabled={!analyticsAvailable}
              checked={enabled}
              onChange={(_, checked) => changeConsent(checked)}
            />
          }
        />
      </Stack>
      <FormHelperText>
        Disabling analytics does not affect gameplay, progression or offline
        functionality.
      </FormHelperText>
      <Typography variant="body2" color="textSecondary">
        For more information about how we collect and process data, please read
        our{" "}
        <Link
          href="https://github.com/mhollink/glodvaka/blob/main/PRIVACY.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Statement
        </Link>
        .
      </Typography>

      {error && (
        <Alert severity="warning">
          Unable to change analytics preferences.
        </Alert>
      )}
    </Stack>
  );
}
