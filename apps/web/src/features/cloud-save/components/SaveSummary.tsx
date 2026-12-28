import { gameContent } from "@glodvaka/content";
import { type GameSave, levelForSkill } from "@glodvaka/domain";
import { getQuestProgressSummary } from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface Props {
  readonly title: string;
  readonly device: string;
  readonly game: GameSave | undefined;
  readonly savedAt?: string;
}

export function SaveSummary({ title, device, game, savedAt }: Props) {
  if (!game) {
    return <Alert severity="warning">{title}: Incompatible save.</Alert>;
  }

  const { character } = game;
  const { completedQuests, totalQuests, earnedQuestPoints, totalQuestPoints } =
    getQuestProgressSummary(game, gameContent);
  const totalLevel = Object.keys(gameContent.skills).reduce(
    (total, id) => total + levelForSkill(character.skills, id),
    0,
  );
  const experience = Object.values(character.skills).reduce(
    (total, xp) => total + xp,
    0,
  );
  const node =
    gameContent.locations[character.nodeId] ??
    gameContent.sites[character.nodeId];
  const activity = game.activeActivity
    ? gameContent.activities[game.activeActivity.activityId]?.name
    : null;

  return (
    <Paper variant="outlined" sx={{ p: 2, flex: 1 }}>
      <Stack spacing={1}>
        <Typography variant="h6">{title}</Typography>
        <Typography>{device}</Typography>
        <Typography variant="body2">
          Last saved:{" "}
          {new Date(savedAt ?? game.lastSimulatedAt).toLocaleString()}
        </Typography>
        <Typography variant="body2">Total skill level: {totalLevel}</Typography>
        <Typography variant="body2">
          Total experience: {experience.toLocaleString()}
        </Typography>
        <Typography variant="body2">
          Coins: {character.coins.toLocaleString()}
        </Typography>
        <Typography variant="body2">
          Quests completed: {completedQuests} / {totalQuests}
        </Typography>
        <Typography variant="body2">
          Quest Points: {earnedQuestPoints} / {totalQuestPoints}
        </Typography>
        <Typography variant="body2">
          Location: {node?.name ?? character.nodeId}
        </Typography>
        <Typography variant="body2">Activity: {activity ?? "None"}</Typography>
      </Stack>
    </Paper>
  );
}
