import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AnalyticsSettings } from "@/analytics/AnalyticsSettings";
import { useScreenView } from "@/analytics/use-screen-view";
import { AccountSettings } from "@/features/auth/components/AccountSettings.tsx";
import { CelebrationSettings } from "@/features/celebrations/components/CelebrationSettings";
import { CloudSaveSettings } from "@/features/cloud-save/components/CloudSaveSettings.tsx";
import { DevelopmentSettings } from "@/features/settings/DevelopmentSettings.tsx";

export function SettingsPage() {
  useScreenView("settings");

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h1">
        Settings
      </Typography>

      <Divider />

      <AccountSettings />
      <CloudSaveSettings />

      <CelebrationSettings />
      <AnalyticsSettings />
      <DevelopmentSettings />
    </Stack>
  );
}
