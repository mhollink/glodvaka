import { ButtonGroup, FormHelperText } from "@mui/material";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { useCelebration } from "../celebration-context";
import type { Celebration } from "../celebration-intensity";

const PREVIEWS = [
  { intensity: "normal", skillIds: [] },
  { intensity: "notable", milestone: 25, skillIds: ["woodcutting"] },
  { intensity: "major", milestone: 50, skillIds: ["woodcutting"] },
  { intensity: "epic", milestone: 75, skillIds: ["woodcutting"] },
  { intensity: "legendary", milestone: 99, skillIds: ["woodcutting"] },
] as const satisfies readonly Celebration[];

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
          {PREVIEWS.map((preview) => (
            <Button
              key={preview.intensity}
              variant="outlined"
              onClick={() => celebrate(preview)}
            >
              Preview {preview.intensity}
            </Button>
          ))}
        </ButtonGroup>
      )}
    </Stack>
  );
}
