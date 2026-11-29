import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { LuSkull, LuUserRound } from "react-icons/lu";
import type {
  AttackTimer,
  CombatantPresentation,
} from "../combat-encounter-presentation";

interface Props {
  readonly combatant: CombatantPresentation;
  readonly kind: "player" | "monster";
  readonly subtitle: string;
  readonly autoEatThreshold?: number;
  readonly children?: ReactNode;
}

const numberFormatter = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 2,
});

const percentageFormatter = new Intl.NumberFormat(undefined, {
  style: "percent",
  maximumFractionDigits: 1,
});

export function CombatantPanel({
  combatant,
  kind,
  subtitle,
  autoEatThreshold,
  children,
}: Props) {
  const { name, hitpoints, stats, attack } = combatant;

  const Icon = kind === "player" ? LuUserRound : LuSkull;

  const healthProgress = Math.max(
    0,
    Math.min(100, (hitpoints / stats.maxHitpoints) * 100),
  );

  const healthColor =
    kind === "monster" || healthProgress <= 25
      ? "error"
      : healthProgress <= 50
        ? "warning"
        : "success";

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        bgcolor: "background.default",
        minWidth: 0,
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              color: kind === "player" ? "primary.main" : "error.main",
              display: "flex",
            }}
          >
            <Icon size={28} aria-hidden />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" noWrap>
              {name}
            </Typography>

            <Typography
              variant="caption"
              color="textSecondary"
              sx={{ textTransform: "capitalize" }}
            >
              {subtitle}
            </Typography>
          </Box>
        </Stack>

        <Stack spacing={0.75}>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="caption" color="textSecondary">
              Hitpoints
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {hitpoints} / {stats.maxHitpoints}
            </Typography>
          </Stack>

          <Box sx={{ position: "relative" }}>
            <LinearProgress
              variant="determinate"
              value={healthProgress}
              color={healthColor}
              aria-label={`${name} hitpoints`}
              sx={{ height: 10 }}
            />

            {autoEatThreshold !== undefined && (
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  left: `${(autoEatThreshold / stats.maxHitpoints) * 100}%`,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  bgcolor: "background.paper",
                  transform: "translateX(-50%)",
                }}
              />
            )}
          </Box>

          {autoEatThreshold !== undefined && (
            <Typography variant="caption" color="textSecondary">
              Auto-eat at {autoEatThreshold} HP
            </Typography>
          )}
        </Stack>

        <AttackProgress
          timer={attack}
          label={`${name} attack timer`}
          color={kind === "player" ? "primary" : "error"}
        />

        <Divider />

        <Stack spacing={0.75}>
          <CombatStat
            label="Maximum hit"
            value={numberFormatter.format(stats.maxHit)}
          />

          <CombatStat
            label="Accuracy"
            value={percentageFormatter.format(stats.accuracy)}
          />

          <CombatStat
            label="Melee defense"
            value={numberFormatter.format(stats.defense.melee)}
          />

          <CombatStat
            label="Ranged defense"
            value={numberFormatter.format(stats.defense.ranged)}
          />

          <CombatStat
            label="Magic defense"
            value={numberFormatter.format(stats.defense.magic)}
          />
        </Stack>

        {children && (
          <>
            <Divider />
            {children}
          </>
        )}
      </Stack>
    </Paper>
  );
}

function formatAttackTime(milliseconds: number): string {
  return `${(milliseconds / 1_000).toFixed(1)}s`;
}

export function AttackProgress({
  timer,
  label,
  color,
}: {
  readonly timer: AttackTimer;
  readonly label: string;
  readonly color: "primary" | "error";
}) {
  return (
    <Stack spacing={0.75}>
      <Stack direction="row" sx={{ justifyContent: "space-between" }}>
        <Typography variant="caption" color="textSecondary">
          Next attack
        </Typography>

        <Typography
          variant="caption"
          sx={{ fontVariantNumeric: "tabular-nums" }}
        >
          {formatAttackTime(timer.remainingMs)}
          {" / "}
          {formatAttackTime(timer.intervalMs)}
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={timer.progress}
        color={color}
        aria-label={label}
        sx={{
          height: 6,
          "& .MuiLinearProgress-bar": {
            transition: "none",
          },
        }}
      />
    </Stack>
  );
}

function CombatStat({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <Stack direction="row" spacing={1} sx={{ justifyContent: "space-between" }}>
      <Typography variant="caption" color="textSecondary">
        {label}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          fontWeight: 500,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
}
