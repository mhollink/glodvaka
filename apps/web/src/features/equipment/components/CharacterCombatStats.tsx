import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { CombatStats } from "@runemark/domain";

interface StatRow {
  readonly label: string;
  readonly value: string;
  readonly comparison?: string;
  readonly improvement?: boolean;
}

const percentageFormatter = new Intl.NumberFormat(undefined, {
  style: "percent",
  maximumFractionDigits: 1,
});

const numberFormatter = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 2,
});

function numericStat(
  label: string,
  value: number,
  comparison: number | undefined,
  format: (value: number) => string = (value) => numberFormatter.format(value),
  lowerIsBetter = false,
): StatRow {
  return {
    label,
    value: format(value),

    ...(comparison !== undefined
      ? {
          comparison: format(comparison),
          ...(comparison !== value
            ? {
                improvement: lowerIsBetter
                  ? comparison < value
                  : comparison > value,
              }
            : {}),
        }
      : {}),
  };
}

function formatInterval(value: number): string {
  return `${value / 1_000}s`;
}

interface StatsProps {
  readonly stats: CombatStats;
  readonly comparison?: CombatStats;
}

export function CombatStatRows({ stats, comparison }: StatsProps) {
  const offensive: readonly StatRow[] = [
    {
      label: "Attack type",
      value: stats.attackType,
      ...(comparison ? { comparison: comparison.attackType } : {}),
    },
    numericStat("Maximum hit", stats.maxHit, comparison?.maxHit),
    numericStat("Accuracy", stats.accuracy, comparison?.accuracy, (value) =>
      percentageFormatter.format(value),
    ),
    numericStat(
      "Attack interval",
      stats.attackIntervalMs,
      comparison?.attackIntervalMs,
      formatInterval,
      true,
    ),
  ];

  const defensive: readonly StatRow[] = [
    numericStat(
      "Melee defense",
      stats.defense.melee,
      comparison?.defense.melee,
    ),
    numericStat(
      "Ranged defense",
      stats.defense.ranged,
      comparison?.defense.ranged,
    ),
    numericStat(
      "Magic defense",
      stats.defense.magic,
      comparison?.defense.magic,
    ),
  ];

  return (
    <Stack spacing={1.5}>
      <Typography variant="overline" color="textSecondary">
        Offensive
      </Typography>

      {offensive.map((stat) => (
        <Statistic key={stat.label} stat={stat} />
      ))}

      <Divider />

      <Typography variant="overline" color="textSecondary">
        Defensive
      </Typography>

      {defensive.map((stat) => (
        <Statistic key={stat.label} stat={stat} />
      ))}

      <Divider />

      <Typography variant="overline" color="textSecondary">
        General
      </Typography>

      <Statistic
        stat={numericStat(
          "Maximum hitpoints",
          stats.maxHitpoints,
          comparison?.maxHitpoints,
        )}
      />
    </Stack>
  );
}

function Statistic({ stat }: { readonly stat: StatRow }) {
  const color =
    stat.improvement === undefined
      ? "textPrimary"
      : stat.improvement
        ? "success.main"
        : "error.main";

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Typography variant="body2" color="textSecondary" sx={{ flex: 1 }}>
        {stat.label}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          fontWeight: 600,
          textTransform: "capitalize",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {stat.value}
      </Typography>

      {stat.comparison !== undefined && (
        <>
          <Typography variant="caption" color="textSecondary">
            →
          </Typography>

          <Typography
            variant="body2"
            color={color}
            sx={{
              minWidth: 48,
              textAlign: "right",
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {stat.comparison}
          </Typography>
        </>
      )}
    </Stack>
  );
}

export function CharacterCombatStats({
  stats,
  backpackCapacity,
}: {
  readonly stats: CombatStats;
  readonly backpackCapacity: number;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Stack spacing={2}>
        <Typography variant="h6">Character statistics</Typography>

        <CombatStatRows stats={stats} />

        <Statistic
          stat={{
            label: "Backpack",
            value: `${backpackCapacity} slots`,
          }}
        />
      </Stack>
    </Paper>
  );
}
