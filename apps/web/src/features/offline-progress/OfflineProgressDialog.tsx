import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import type { IconType } from "react-icons";
import {
  LuActivity,
  LuArrowRight,
  LuClock,
  LuCoins,
  LuLandmark,
  LuTrendingUp,
  LuX,
} from "react-icons/lu";
import type { OfflineReport, SkillLevelChange } from "@/game";
import {
  selectDismissOfflineReport,
  selectOfflineReport,
  useGameStore,
} from "@/game";
import { ItemIcon } from "@/shared/components/ItemIcon";
import { SkillIcon } from "@/shared/components/SkillIcon";
import { formatDuration } from "@/shared/utils/format-duration";
import {
  describeGameEvent,
  getReportEntries,
  type ReportEntry,
} from "./offline-presentation";

export function OfflineProgressDialog() {
  const report = useGameStore(selectOfflineReport);
  const dismiss = useGameStore(selectDismissOfflineReport);

  if (!report) return null;

  const { elapsedMs, summary, events } = report;

  const experience = getReportEntries(
    summary.experienceGained,
    gameContent.skills,
  );

  const gained = getReportEntries(summary.itemsGained, gameContent.items);

  const consumed = getReportEntries(summary.itemsConsumed, gameContent.items);

  const banked = getReportEntries(summary.itemsBanked, gameContent.items);

  const totalExperience = experience.reduce(
    (total, entry) => total + entry.quantity,
    0,
  );

  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={dismiss}
      scroll="paper"
      aria-labelledby="offline-progress-title"
    >
      <DialogTitle id="offline-progress-title" sx={{ pr: 6 }}>
        Welcome back
        <IconButton
          onClick={dismiss}
          aria-label="Close offline report"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: "text.secondary",
          }}
        >
          <LuX size={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3}>
          <Typography variant="body2" color="textSecondary">
            Your adventure continued while you were away. Here is what you
            accomplished.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 1.5,
            }}
          >
            <ReportStatistic
              icon={LuClock}
              label="Time away"
              value={formatDuration(elapsedMs)}
              color="primary.main"
            />

            <ReportStatistic
              icon={LuActivity}
              label="Completed actions"
              value={summary.completedActions.toLocaleString()}
              color="primary.main"
            />

            <ReportStatistic
              icon={LuTrendingUp}
              label="Experience gained"
              value={totalExperience.toLocaleString()}
              color="success.main"
            />

            <ReportStatistic
              icon={LuCoins}
              label="Coins gained"
              value={summary.coinsGained.toLocaleString()}
              color="warning.main"
            />
          </Box>

          <SkillProgression
            entries={experience}
            levelChanges={report.levelChanges}
          />

          <ItemReport
            title="Items gained"
            entries={gained}
            prefix="+"
            color="success.main"
          />

          <ItemReport
            title="Items consumed"
            entries={consumed}
            prefix="-"
            color="warning.main"
          />

          <BankingReport trips={summary.bankTrips} entries={banked} />

          {events.length > 0 && (
            <Stack spacing={1.5}>
              <Divider />

              <Typography variant="subtitle2">Activity events</Typography>

              {events.map((event) => (
                <Alert
                  key={`${event.type}:${event.timestamp}:${event.nodeId}:${event.activityId}:${event.reason}`}
                  severity={
                    event.reason === "PLAYER_DEFEATED" ? "error" : "warning"
                  }
                >
                  {describeGameEvent(event, gameContent)}
                </Alert>
              ))}
            </Stack>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button fullWidth variant="contained" onClick={dismiss}>
          Continue adventure
        </Button>
      </DialogActions>
    </Dialog>
  );
}

interface ReportStatisticProps {
  readonly icon: IconType;
  readonly label: string;
  readonly value: string;
  readonly color: string;
}

function ReportStatistic({
  icon: Icon,
  label,
  value,
  color,
}: ReportStatisticProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 1.5,
        minWidth: 0,
        bgcolor: "background.default",
      }}
    >
      <Stack spacing={0.75}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              display: "flex",
              color,
              flexShrink: 0,
            }}
          >
            <Icon size={16} aria-hidden />
          </Box>

          <Typography variant="caption" color="textSecondary">
            {label}
          </Typography>
        </Stack>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 650,
            fontVariantNumeric: "tabular-nums",
            overflowWrap: "anywhere",
          }}
        >
          {value}
        </Typography>
      </Stack>
    </Paper>
  );
}

function SkillProgression({
  entries,
  levelChanges,
}: {
  readonly entries: readonly ReportEntry[];
  readonly levelChanges: OfflineReport["levelChanges"];
}) {
  if (entries.length === 0) return null;

  const totalLevelsGained = Object.values(levelChanges).reduce(
    (total, change) =>
      total + (change ? change.currentLevel - change.previousLevel : 0),
    0,
  );

  return (
    <Stack spacing={1.5}>
      <Divider />

      <Stack direction="row" sx={{ alignItems: "center" }}>
        <Typography variant="subtitle2" sx={{ flex: 1 }}>
          Skill progression
        </Typography>

        {totalLevelsGained > 0 && (
          <Typography
            variant="caption"
            color="success.main"
            sx={{ fontWeight: 600 }}
          >
            +{totalLevelsGained} {totalLevelsGained === 1 ? "level" : "levels"}
          </Typography>
        )}
      </Stack>

      {entries.map((entry) => {
        const levelChange = levelChanges[entry.id];

        return (
          <Stack
            key={entry.id}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center" }}
          >
            <SkillIcon skillId={entry.id} size={28} />

            <Stack spacing={0} sx={{ flex: 1 }}>
              <Typography variant="body2">{entry.name}</Typography>

              <Typography variant="caption" color="success.main">
                +{entry.quantity.toLocaleString()} XP
              </Typography>
            </Stack>

            {levelChange && <LevelChange change={levelChange} />}
          </Stack>
        );
      })}
    </Stack>
  );
}

function LevelChange({ change }: { readonly change: SkillLevelChange }) {
  const gained = change.currentLevel - change.previousLevel;

  return (
    <Stack spacing={0} sx={{ alignItems: "flex-end" }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Typography variant="body2" color="textSecondary">
          {change.previousLevel}
        </Typography>

        <Box sx={{ display: "flex", color: "text.secondary" }}>
          <LuArrowRight size={14} aria-hidden />
        </Box>

        <Typography variant="h6" color="success.main" sx={{ fontWeight: 700 }}>
          {change.currentLevel}
        </Typography>
      </Stack>

      <Typography variant="caption" color="success.main">
        +{gained} {gained === 1 ? "level" : "levels"}
      </Typography>
    </Stack>
  );
}

interface ItemReportProps {
  readonly title: string;
  readonly entries: readonly ReportEntry[];
  readonly prefix: string;
  readonly color: string;
}

function ItemReport({ title, entries, prefix, color }: ItemReportProps) {
  if (entries.length === 0) return null;

  return (
    <Stack spacing={1.5}>
      <Divider />

      <Typography variant="subtitle2">{title}</Typography>

      <ItemReportRows entries={entries} prefix={prefix} color={color} />
    </Stack>
  );
}

function ItemReportRows({
  entries,
  prefix,
  color,
}: Omit<ItemReportProps, "title">) {
  return (
    <>
      {entries.map((entry) => (
        <Stack
          key={entry.id}
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center" }}
        >
          <ItemIcon itemId={entry.id} size={24} />

          <Typography variant="body2" sx={{ flex: 1 }}>
            {entry.name}
          </Typography>

          <Typography variant="body2" color={color} sx={{ fontWeight: 600 }}>
            {prefix}
            {entry.quantity.toLocaleString()}
          </Typography>
        </Stack>
      ))}
    </>
  );
}

interface BankingReportProps {
  readonly trips: number;
  readonly entries: readonly ReportEntry[];
}

function BankingReport({ trips, entries }: BankingReportProps) {
  if (trips === 0 && entries.length === 0) {
    return null;
  }

  return (
    <Stack spacing={1.5}>
      <Divider />

      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Box sx={{ display: "flex", color: "primary.main" }}>
          <LuLandmark size={24} aria-hidden />
        </Box>

        <Typography variant="subtitle2" sx={{ flex: 1 }}>
          Banking trips
        </Typography>

        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {trips.toLocaleString()}
        </Typography>
      </Stack>
    </Stack>
  );
}
