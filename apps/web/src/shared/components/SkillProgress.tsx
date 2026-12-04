import {
  experienceUntilNextLevel,
  progressTowardsNextLevel,
} from "@glodvaka/domain";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface Props {
  readonly experience: number;
  readonly color?: string | undefined;
  readonly showDetails?: boolean;
  readonly label?: string;
}

export function SkillProgress({
  experience,
  color,
  showDetails = false,
  label = "Skill progress",
}: Props) {
  const progress = progressTowardsNextLevel(experience) * 100;
  const remaining = experienceUntilNextLevel(experience);

  return (
    <Stack spacing={0.75}>
      <LinearProgress
        variant="determinate"
        value={progress}
        aria-label={label}
        sx={{
          height: showDetails ? 6 : 3,
          "& .MuiLinearProgress-bar": {
            bgcolor:
              remaining === null ? "primary.light" : (color ?? "primary.main"),
          },
        }}
      />

      {showDetails && (
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography variant="caption" color="textSecondary">
            {experience.toLocaleString()} XP
          </Typography>

          <Typography variant="caption" color="textSecondary">
            {remaining === null
              ? "Mastered"
              : `${remaining.toLocaleString()} XP until next level`}
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
