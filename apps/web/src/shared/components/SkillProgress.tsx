import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  experienceUntilNextLevel,
  progressTowardsNextLevel,
} from "@runemark/domain";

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
            bgcolor: color ?? "primary.main",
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
              ? "Maximum level reached"
              : `${remaining.toLocaleString()} XP until next level`}
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
