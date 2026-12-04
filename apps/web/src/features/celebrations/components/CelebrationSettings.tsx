import { ButtonGroup, FormHelperText } from "@mui/material";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import type { CelebrationIntensity } from "@/features/celebrations/celebration-intensity.ts";
import { useCelebration } from "../celebration-context";

export function CelebrationSettings() {
  const { preferences, updatePreferences, celebrate } = useCelebration();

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

      <FormHelperText>
        Display glowing embers when reaching new levels and milestones.
      </FormHelperText>

      <FormControlLabel
        label="Celebration sounds"
        control={
          <Switch
            checked={preferences.sound}
            onChange={(_, sound) => updatePreferences({ sound })}
          />
        }
      />

      <FormHelperText>
        Play a thematic sound when celebrating progression.
      </FormHelperText>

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

      <FormHelperText>
        Visual celebrations respect your device's reduced-motion preference.
      </FormHelperText>

      {import.meta.env.DEV && (
        <ButtonGroup>
          {["normal", "notable", "major", "epic", "legendary"].map(
            (intensity: CelebrationIntensity) => (
              <Button variant="outlined" onClick={() => celebrate(intensity)}>
                Preview {intensity}
              </Button>
            ),
          )}
        </ButtonGroup>
      )}
    </Stack>
  );
}
