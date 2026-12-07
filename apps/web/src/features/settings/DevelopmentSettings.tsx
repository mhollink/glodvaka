import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuRotateCcw } from "react-icons/lu";
import { useGameReset } from "@/game";

export function DevelopmentSettings() {
  const reset = useGameReset();

  if (!import.meta.env.DEV || !reset) return null;

  function handleReset(): void {
    const confirmed = window.confirm(
      "Replace your existing save with a new game? " +
        "All character and quest progression will be lost.",
    );

    if (confirmed) {
      void reset?.();
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h6">Development tools</Typography>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
          <Typography variant="subtitle2">Reset game</Typography>

          <Typography variant="body2" color="textSecondary">
            Replace the current save with a new character. All skills, items,
            equipment, coins, quests and discoveries will be reset.
          </Typography>

          <Button
            variant="outlined"
            color="error"
            startIcon={<LuRotateCcw size={18} />}
            onClick={handleReset}
          >
            Reset game
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}
