import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuPickaxe } from "react-icons/lu";
import {
  selectActiveActivity,
  selectStartActivity,
  useGameStore,
} from "@/game";
import { PlaceholderPage } from "@/shared/components/PlaceholderPage";

export function SkillsPage() {
  const startActivity = useGameStore(selectStartActivity);
  const activity = useGameStore(selectActiveActivity);

  const mining =
    activity?.activityId === "mine-copper" &&
    activity.nodeId === "goldvale-copper-mine" &&
    activity.status === "running";

  return (
    <PlaceholderPage
      title="Skills"
      description="Train your skills and unlock new activities."
    >
      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
        <Typography variant="h6">Mining</Typography>

        <Typography color="textSecondary">
          Temporary activity selection.
        </Typography>

        <Button
          variant="contained"
          startIcon={<LuPickaxe size={18} />}
          disabled={mining}
          onClick={() => startActivity("goldvale-copper-mine", "mine-copper")}
        >
          Mine copper
        </Button>
      </Stack>
    </PlaceholderPage>
  );
}
