import { gameContent } from "@glodvaka/content";
import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import {
  getQuestObjectiveDisplayProgress,
  getQuestStatus,
  isQuestReady,
} from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuBookOpen, LuCheck, LuCircle } from "react-icons/lu";
import { useScreenView } from "@/analytics/use-screen-view";
import { selectGame, useGameStore } from "@/game";

export function JournalPage() {
  useScreenView("journal");
  const game = useGameStore(selectGame);
  if (!game) return null;

  const discovered = Object.values(gameContent.quests).filter(
    (quest) => getQuestStatus(game, quest.id) !== "not-started",
  );
  const active = discovered.filter(
    (quest) => getQuestStatus(game, quest.id) === "active",
  );
  const completed = discovered.filter(
    (quest) => getQuestStatus(game, quest.id) === "completed",
  );

  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Box sx={{ color: "primary.main", display: "flex" }}>
          <LuBookOpen size={32} aria-hidden />
        </Box>
        <Box>
          <Typography variant="h5" component="h1">
            Journal
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Track your quests and discoveries.
          </Typography>
        </Box>
      </Stack>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack direction="row" spacing={3}>
          <Box>
            <Typography variant="h6">{active.length}</Typography>
            <Typography variant="caption" color="textSecondary">
              Active quests
            </Typography>
          </Box>
          <Box>
            <Typography variant="h6">{completed.length}</Typography>
            <Typography variant="caption" color="textSecondary">
              Completed quests
            </Typography>
          </Box>
        </Stack>
      </Paper>
      <Stack spacing={2}>
        <Typography variant="h6" component="h2">
          Active quests
        </Typography>
        {active.length === 0 && (
          <Typography color="textSecondary">
            No active quests. Speak with the inhabitants of the world to
            discover their stories.
          </Typography>
        )}
        {active.map((quest) => (
          <QuestCard key={quest.id} quest={quest} game={game} />
        ))}
      </Stack>
      {completed.length > 0 && (
        <Stack spacing={2}>
          <Typography variant="h6" component="h2">
            Completed quests
          </Typography>
          {completed.map((quest) => (
            <QuestCard key={quest.id} quest={quest} game={game} />
          ))}
        </Stack>
      )}
    </Stack>
  );
}

function QuestCard({
  quest,
  game,
}: {
  readonly quest: QuestDefinition;
  readonly game: GameSave;
}) {
  const completed = getQuestStatus(game, quest.id) === "completed";
  const ready = isQuestReady(game, quest.id, gameContent);
  const objectives = getQuestObjectiveDisplayProgress(game, quest);
  const npc = gameContent.npcs[quest.completionNpcId];
  const node = npc
    ? (gameContent.locations[npc.nodeId] ?? gameContent.sites[npc.nodeId])
    : undefined;
  const count = objectives.filter((objective) => objective.completed).length;

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Typography variant="h6" component="h3" sx={{ flex: 1 }}>
            {quest.name}
          </Typography>
          <Chip
            size="small"
            color={completed || ready ? "success" : "default"}
            label={
              completed
                ? "Completed"
                : ready
                  ? "Ready to turn in"
                  : "In progress"
            }
          />
        </Stack>
        <Typography variant="body2" color="textSecondary">
          {quest.description}
        </Typography>
        <Typography variant="body2">
          {count} / {objectives.length} objectives
        </Typography>
        <Divider />
        {objectives.map((objective) => (
          <Stack
            key={objective.id}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "flex-start" }}
          >
            <Box
              sx={{
                color: objective.completed ? "success.main" : "text.secondary",
                display: "flex",
                pt: 0.5,
              }}
            >
              {objective.completed ? (
                <LuCheck aria-label="Completed" />
              ) : (
                <LuCircle aria-label="Incomplete" />
              )}
            </Box>
            <Stack spacing={0.75} sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2">{objective.description}</Typography>
              {objective.items.map((item) => (
                <Stack key={item.itemId} spacing={0.5}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ justifyContent: "space-between" }}
                  >
                    <Typography variant="caption" color="textSecondary">
                      {gameContent.items[item.itemId]?.name ?? item.itemId}
                    </Typography>
                    <Typography variant="caption">
                      {item.current} / {item.target}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    color={objective.completed ? "success" : "primary"}
                    value={Math.min(100, (item.current / item.target) * 100)}
                    aria-label={`${objective.description} ${gameContent.items[item.itemId]?.name ?? item.itemId}`}
                  />
                </Stack>
              ))}
            </Stack>
          </Stack>
        ))}
        {!completed && (
          <>
            <Divider />
            <Typography variant="subtitle2">Quest guidance</Typography>
            {quest.journal.map((line) => (
              <Typography key={line} variant="body2" color="textSecondary">
                {line}
              </Typography>
            ))}
            {npc && (
              <Typography
                variant="body2"
                color={ready ? "success.main" : "textSecondary"}
              >
                Return to {npc.name}
                {node ? ` in ${node.name}` : ""} to finish this quest.
              </Typography>
            )}
          </>
        )}
        <Divider />
        <Typography variant="subtitle2">
          {completed ? "Rewards received" : "Rewards"}
        </Typography>
        {quest.rewards.coins !== undefined && (
          <Typography variant="body2">
            {quest.rewards.coins.toLocaleString()} coins
          </Typography>
        )}
        {(quest.rewards.experience ?? []).map((reward) => (
          <Typography key={reward.skillId} variant="body2">
            {reward.amount.toLocaleString()}{" "}
            {gameContent.skills[reward.skillId]?.name ?? reward.skillId} XP
          </Typography>
        ))}
      </Stack>
    </Paper>
  );
}
