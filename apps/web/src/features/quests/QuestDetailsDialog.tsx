import { gameContent } from "@glodvaka/content";
import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import {
  getQuestStageProgress,
  getQuestStatus,
  isQuestReady,
  type QuestStageProgress,
} from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useId } from "react";
import { LuCheck, LuCircle, LuCoins } from "react-icons/lu";
import { ItemIcon } from "@/shared/components/ItemIcon.tsx";
import { SkillIcon } from "@/shared/components/SkillIcon.tsx";

interface Props {
  readonly quest: QuestDefinition;
  readonly game: GameSave;
  readonly onClose: () => void;
}

export function QuestDetailsDialog({ quest, game, onClose }: Props) {
  const titleId = useId();
  const completed = getQuestStatus(game, quest.id) === "completed";
  const ready = isQuestReady(game, quest.id, gameContent);
  const stages = getQuestStageProgress(game, quest);
  const index = stages.findIndex((stage) => !stage.completed);
  const stage = index < 0 ? undefined : stages[index];
  const npc = gameContent.npcs[quest.completionNpcId];
  const node = npc
    ? (gameContent.locations[npc.nodeId] ?? gameContent.sites[npc.nodeId])
    : undefined;

  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={onClose}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>{quest.name}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          <Typography variant="body2" color="textSecondary">
            {quest.description}
          </Typography>
          {completed ? (
            <Typography color="success.main" variant="subtitle1">
              Quest completed
            </Typography>
          ) : ready ? (
            <Stack spacing={1}>
              <Typography variant="subtitle1" color="success.main">
                Ready to turn in
              </Typography>
              <Typography variant="body2">
                All objectives are fulfilled.
              </Typography>
            </Stack>
          ) : stage ? (
            <Stack spacing={2}>
              <Stack
                direction="row"
                spacing={0.75}
                aria-label={`Milestone ${index + 1} of ${stages.length}`}
              >
                {stages.map((entry, i) => (
                  <Box
                    key={entry.id}
                    sx={{
                      flex: 1,
                      height: 5,
                      borderRadius: 2,
                      bgcolor: entry.completed
                        ? "success.main"
                        : i === index
                          ? "primary.main"
                          : "action.disabledBackground",
                    }}
                  />
                ))}
              </Stack>
              <Typography variant="caption" color="textSecondary">
                Milestone {index + 1} of {stages.length}
              </Typography>
              <Typography variant="h6" component="h3">
                {stage.title}
              </Typography>
              <QuestStageObjectives stage={stage} />
              {stage.guidance && (
                <Typography variant="body2" color="textSecondary">
                  {stage.guidance}
                </Typography>
              )}
            </Stack>
          ) : null}
          {!completed && npc && (
            <Typography
              variant="body2"
              color={ready ? "success.main" : "textSecondary"}
            >
              Return to {npc.name}
              {node ? ` in ${node.name}` : ""}{" "}
              {ready
                ? "to claim your reward."
                : "when your objectives are fulfilled."}
            </Typography>
          )}
          <Divider />
          <Typography variant="subtitle2">
            {completed ? "Rewards received" : "Rewards"}
          </Typography>
          <Stack spacing={1}>
            {quest.rewards.coins !== undefined && (
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <LuCoins size={20} />

                <Typography variant="body2">
                  {quest.rewards.coins.toLocaleString()} coins
                </Typography>
              </Stack>
            )}
            {(quest.rewards.items ?? []).map((reward) => (
              <Stack
                key={reward.itemId}
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <ItemIcon itemId={reward.itemId} size={20} />
                <Typography variant="body2">
                  {reward.quantity} ×{" "}
                  {gameContent.items[reward.itemId]?.name ?? reward.itemId}
                </Typography>
              </Stack>
            ))}
            {(quest.rewards.experience ?? []).map((reward) => (
              <Stack
                key={reward.skillId}
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <SkillIcon skillId={reward.skillId} size={20} />
                <Typography key={reward.skillId} variant="body2">
                  {reward.amount.toLocaleString()}{" "}
                  {gameContent.skills[reward.skillId]?.name ?? reward.skillId}{" "}
                  XP
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

function QuestStageObjectives({
  stage,
}: {
  readonly stage: QuestStageProgress;
}) {
  return (
    <Stack spacing={2}>
      {stage.objectives.map((objective) => (
        <Stack
          direction="row"
          key={objective.id}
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
            {objective.counter && (
              <Stack spacing={0.5}>
                <Typography variant="caption" sx={{ textAlign: "right" }}>
                  {objective.counter.current} / {objective.counter.target}
                </Typography>

                <LinearProgress
                  variant="determinate"
                  color={objective.completed ? "success" : "primary"}
                  value={
                    (objective.counter.current / objective.counter.target) * 100
                  }
                  aria-label={objective.description}
                />
              </Stack>
            )}
            {objective.items.map((item) => (
              <Stack spacing={0.5} key={item.itemId}>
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
    </Stack>
  );
}
