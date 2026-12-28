import { gameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import { getQuestProgressSummary } from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Chip from "@mui/material/Chip";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { LuBookOpen } from "react-icons/lu";
import { useSearchParams } from "react-router";
import { useScreenView } from "@/analytics/use-screen-view";
import { selectGame, useGameStore } from "@/game";
import {
  filterJournalEntries,
  getQuestJournalEntry,
  getSelectedJournalQuest,
  type JournalQuestStatus,
  type QuestFilter,
  withSelectedJournalQuest,
} from "./journal-model";
import { QuestDetailsDialog } from "./QuestDetailsDialog";

export function JournalPage() {
  useScreenView("journal");
  const game = useGameStore(selectGame);

  if (!game) return null;
  return <JournalPageInner game={game} />;
}

function JournalPageInner({ game }: { game: GameSave }) {
  const [filter, setFilter] = useState<QuestFilter>("active");
  const [searchParams, setSearchParams] = useSearchParams();

  const quests = Object.values(gameContent.quests);
  const entries = quests.map((quest) => getQuestJournalEntry(game, quest));
  const active = filterJournalEntries(entries, "active").length;
  const available = filterJournalEntries(entries, "available").length;
  const { completedQuests, totalQuests, earnedQuestPoints, totalQuestPoints } =
    getQuestProgressSummary(game, gameContent);
  const visible = filterJournalEntries(entries, filter);
  const selected = getSelectedJournalQuest(searchParams);

  useEffect(() => {
    if (active !== 0) return;
    if (available !== 0) {
      setFilter("available");
      return;
    }
    setFilter("all");
  }, [active, available]);

  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Box sx={{ color: "primary.main", display: "flex" }}>
          <LuBookOpen size={32} aria-hidden />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" component="h1">
            Journal
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Every journey begins with a story.
          </Typography>
        </Box>
      </Stack>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack spacing={2}>
          <Box>
            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: "baseline", justifyContent: "space-between" }}
            >
              <Typography variant="subtitle2">Quest Points</Typography>
              <Typography variant="h5" color="primary.main">
                {earnedQuestPoints} / {totalQuestPoints}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={
                totalQuestPoints === 0
                  ? 0
                  : (earnedQuestPoints / totalQuestPoints) * 100
              }
              color={
                totalQuestPoints > 0 && earnedQuestPoints === totalQuestPoints
                  ? "success"
                  : "primary"
              }
              aria-label="Quest Points completion"
              sx={{ mt: 1 }}
            />
          </Box>
          <Stack
            direction="row"
            spacing={3}
            sx={{ justifyContent: "space-around" }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h5" color="primary.main">
                {active}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Active quests
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h5">{available}</Typography>
              <Typography variant="caption" color="textSecondary">
                Available quests
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h5">
                {completedQuests} / {totalQuests}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Completed quests
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Paper>

      <Stack spacing={1.5}>
        <Typography variant="h6" component="h2">
          Quests
        </Typography>
        <ToggleButtonGroup
          exclusive
          fullWidth
          size="small"
          value={filter}
          aria-label="Quest filter"
          onChange={(_, value: QuestFilter | null) => {
            if (value) setFilter(value);
          }}
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="available">Available</ToggleButton>
          <ToggleButton value="active">Active</ToggleButton>
          <ToggleButton value="completed">Completed</ToggleButton>
        </ToggleButtonGroup>
        {visible.length === 0 && (
          <Typography color="textSecondary" variant="body2">
            {filter === "all"
              ? "No quests found."
              : `No ${filter} quests. Check All for other quests and their requirements.`}
          </Typography>
        )}
        {visible.map(({ quest, status, requirements }) => {
          const unmet = requirements.filter((requirement) => !requirement.met);

          const content = (
            <Stack spacing={0.75} sx={{ p: 2, textAlign: "left" }}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", flexWrap: "wrap" }}
              >
                <Typography
                  variant="subtitle1"
                  component="h3"
                  sx={{ flex: 1, minWidth: 0 }}
                >
                  {quest.name}
                </Typography>
                <QuestStatusChip status={status} />
              </Stack>
              <Typography variant="body2" color="textSecondary">
                {quest.description}
              </Typography>
              {status === "locked" && (
                <Stack spacing={0.25}>
                  {unmet
                    .filter((requirement) => requirement.type === "quest")
                    .map((requirement) => (
                      <Typography
                        key={requirement.label}
                        variant="caption"
                        color="warning"
                      >
                        Requires: {requirement.label}
                      </Typography>
                    ))}
                </Stack>
              )}
            </Stack>
          );

          return (
            <Card variant="outlined" key={quest.id}>
              <CardActionArea
                onClick={() =>
                  setSearchParams((params) =>
                    withSelectedJournalQuest(params, quest.id),
                  )
                }
                aria-label={`View ${quest.name}`}
              >
                {content}
              </CardActionArea>
            </Card>
          );
        })}
      </Stack>
      {selected && (
        <QuestDetailsDialog
          quest={selected}
          game={game}
          onClose={() =>
            setSearchParams(
              (params) => withSelectedJournalQuest(params, null),
              { replace: true },
            )
          }
        />
      )}
    </Stack>
  );
}

function QuestStatusChip({ status }: { status: JournalQuestStatus }) {
  switch (status) {
    case "completed":
      return (
        <Chip size="small" color="success" variant="filled" label="Completed" />
      );
    case "locked":
      return (
        <Chip size="small" color="warning" variant="outlined" label="Locked" />
      );
    case "available":
      return (
        <Chip
          size="small"
          color="success"
          variant="outlined"
          label="Available"
        />
      );
    case "ready":
      return (
        <Chip
          size="small"
          color="success"
          variant="outlined"
          label="Ready to turn in"
        />
      );
    case "active":
      return (
        <Chip size="small" color="info" variant="filled" label="In progress" />
      );
  }
}
