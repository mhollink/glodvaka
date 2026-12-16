import { gameContent } from "@glodvaka/content";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  selectMasteredSkillCount,
  selectOverallMasteryProgress,
  selectTotalExperience,
  selectTotalSkillLevel,
  useGameStore,
} from "@/game";

const skillCount = Object.keys(gameContent.skills).length;

const compactNumberFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 2,
});

export function SkillStatistics({ compact = false }: { compact?: boolean }) {
  const totalLevel = useGameStore(selectTotalSkillLevel) ?? 0;
  const totalExperience = useGameStore(selectTotalExperience) ?? 0;
  const masteredSkills = useGameStore(selectMasteredSkillCount) ?? 0;

  const progress = useGameStore(selectOverallMasteryProgress) ?? 0;

  return (
    <Stack spacing={1.5}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 1,
        }}
      >
        <Statistic
          label="Total level"
          value={totalLevel.toLocaleString()}
          compact={compact}
        />

        <Statistic
          label={compact ? "Experience" : "Total experience"}
          value={compactNumberFormatter.format(totalExperience)}
          description={`${totalExperience.toLocaleString()} XP`}
          compact={compact}
        />

        <Statistic
          label={compact ? "Mastered" : "Mastered skills"}
          value={masteredSkills.toLocaleString()}
          suffix={`/${skillCount}`}
          compact={compact}
        />
      </Box>

      <LinearProgress
        variant="determinate"
        value={progress}
        aria-label="Overall skill mastery progress"
        sx={{
          height: 6,
          borderRadius: 1,
        }}
      />

      <Typography
        variant="caption"
        color="textSecondary"
        sx={{ textAlign: "center" }}
      >
        Overall skill mastery progress: {progress.toFixed(2)}%
      </Typography>
    </Stack>
  );
}

interface StatisticProps {
  readonly label: string;
  readonly value: string;
  readonly suffix?: string;
  readonly description?: string;
  readonly compact?: boolean;
}

function Statistic({
  label,
  value,
  suffix,
  description,
  compact,
}: StatisticProps) {
  return (
    <Stack
      spacing={0.5}
      sx={{
        alignItems: "center",
        textAlign: "center",
        minWidth: 0,
      }}
    >
      <Typography
        variant="caption"
        color="textSecondary"
        sx={{
          lineHeight: 1.3,
        }}
      >
        {label}
      </Typography>

      <Typography
        variant={compact ? "h6" : "h5"}
        color="primary.light"
        title={description}
        sx={{
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          whiteSpace: "nowrap",
        }}
      >
        {value}

        {suffix && (
          <Typography component="span" variant="body2" color="textSecondary">
            {suffix}
          </Typography>
        )}
      </Typography>
    </Stack>
  );
}
