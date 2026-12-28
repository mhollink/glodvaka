import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuArrowRight, LuBookOpen } from "react-icons/lu";
import { Link } from "react-router";
import { useGameStore } from "@/game";
import {
  GETTING_STARTED_QUEST_ID,
  shouldShowGettingStarted,
} from "../getting-started-model";
import { withSelectedJournalQuest } from "../journal-model";

export function GettingStartedCard() {
  const visible = useGameStore((state) => shouldShowGettingStarted(state.game));

  if (!visible) return null;

  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 2, borderColor: "primary.main" }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
      >
        <Stack direction="row" spacing={1.5} sx={{ flex: 1, minWidth: 0 }}>
          <Stack sx={{ color: "primary.main", flexShrink: 0, pt: 0.25 }}>
            <LuBookOpen size={24} aria-hidden />
          </Stack>
          <Stack spacing={0.5}>
            <Typography variant="subtitle1" component="h2">
              Your journey begins here
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Speak to Astrid in Eldenvik to begin The First Hearth. Follow the
              introductory quests to learn the skills needed for your adventure.
            </Typography>
          </Stack>
        </Stack>
        <Button
          component={Link}
          to={{
            pathname: "/journal",
            search: withSelectedJournalQuest(
              new URLSearchParams(),
              GETTING_STARTED_QUEST_ID,
            ).toString(),
          }}
          variant="contained"
          endIcon={<LuArrowRight size={16} aria-hidden />}
          sx={{ flexShrink: 0 }}
        >
          View your first quest
        </Button>
      </Stack>
    </Paper>
  );
}
