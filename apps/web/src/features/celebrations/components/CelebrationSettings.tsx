import { ButtonGroup, FormHelperText } from "@mui/material";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { useCelebration } from "../celebration-context";
import type { Celebration } from "../celebration-intensity";

const debugLevelUps = false;

const PREVIEWS = [
  { intensity: "normal", milestones: [] },
  {
    intensity: "notable",
    milestones: [{ skillId: "woodcutting", level: 25 }],
  },
  {
    intensity: "major",
    milestones: [{ skillId: "woodcutting", level: 50 }],
  },
  {
    intensity: "epic",
    milestones: [{ skillId: "woodcutting", level: 75 }],
  },
  {
    intensity: "legendary",
    milestones: [{ skillId: "woodcutting", level: 99 }],
  },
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

      {import.meta.env.DEV && debugLevelUps && (
        <Stack spacing={1}>
          <ButtonGroup fullWidth>
            {PREVIEWS.map((preview) => (
              <Button
                key={preview.intensity}
                variant="outlined"
                onClick={() => celebrate(preview)}
              >
                Preview {preview.intensity}
              </Button>
            ))}

            <Button
              variant="outlined"
              onClick={() =>
                celebrate({
                  intensity: "legendary",
                  milestones: [
                    { skillId: "constitution", level: 99 },
                    { skillId: "attack", level: 50 },
                    { skillId: "strength", level: 25 },
                  ],
                })
              }
            >
              Preview mixed milestones
            </Button>
          </ButtonGroup>
        </Stack>
      )}

      <Divider />
    </Stack>
  );
}
