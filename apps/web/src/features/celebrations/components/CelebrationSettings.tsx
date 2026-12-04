import FormControlLabel from "@mui/material/FormControlLabel";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { useCelebration } from "../celebration-context";

export function CelebrationSettings() {
  const { preferences, updatePreferences } = useCelebration();

  return (
    <Stack spacing={2}>
      <Typography variant="h6" component="h2">
        Celebrations
      </Typography>

      <FormControlLabel
        label="Ember celebrations"
        control={
          <Switch
            checked={preferences.effects}
            onChange={(_, effects) => updatePreferences({ effects })}
          />
        }
      />

      <Typography variant="body2" color="textSecondary">
        Display glowing embers when reaching new levels and milestones.
      </Typography>

      <FormControlLabel
        label="Celebration sounds"
        control={
          <Switch
            checked={preferences.sound}
            onChange={(_, sound) => updatePreferences({ sound })}
          />
        }
      />

      <Typography variant="body2" color="textSecondary">
        Play a thematic sound when celebrating progression.
      </Typography>

      <Typography id="celebration-volume">
        Sound volume: {preferences.volume}%
      </Typography>

      <Slider
        aria-labelledby="celebration-volume"
        value={preferences.volume}
        disabled={!preferences.sound}
        min={0}
        max={100}
        step={5}
        onChange={(_, volume) => {
          if (typeof volume === "number") {
            updatePreferences({ volume });
          }
        }}
      />

      <Typography variant="caption" color="textSecondary">
        Visual celebrations respect your device's reduced-motion preference.
      </Typography>
    </Stack>
  );
}
