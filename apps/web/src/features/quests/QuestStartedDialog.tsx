import type { QuestDefinition } from "@glodvaka/domain";
import { getQuestStageProgress } from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useId } from "react";
import { LuBookOpen, LuCircle, LuScrollText } from "react-icons/lu";
import { selectGame, useGameStore } from "@/game";

interface Props {
  readonly quest: QuestDefinition;
  readonly onClose: () => void;
}

export function QuestStartedDialog({ quest, onClose }: Props) {
  const statusId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const game = useGameStore(selectGame);
  const stages = game ? getQuestStageProgress(game, quest) : [];
  const stage = stages.find((entry) => !entry.completed);

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={onClose}
      aria-labelledby={`${statusId} ${titleId}`}
      aria-describedby={descriptionId}
      slotProps={{
        paper: {
          sx: {
            border: "1px solid",
            borderColor: "primary.dark",
            backgroundImage:
              "radial-gradient(ellipse at top, rgba(255, 173, 64, 0.10), transparent 62%)",
          },
        },
      }}
    >
      <DialogTitle component="div" sx={{ pt: 4, pb: 2 }}>
        <Stack spacing={1.5} sx={{ alignItems: "center", textAlign: "center" }}>
          <Box
            sx={{
              display: "grid",
              placeItems: "center",
              width: 76,
              height: 76,
              borderRadius: "50%",
              border: "1px solid",
              borderColor: "primary.main",
              outline: "1px dashed",
              outlineColor: (theme) => theme.palette.primary.dark,
              outlineOffset: 5,
              color: "primary.light",
              bgcolor: "background.default",
              boxShadow: "0 0 28px rgba(255, 173, 64, 0.20)",
            }}
          >
            <LuScrollText size={40} aria-hidden />
          </Box>
          <Typography
            id={statusId}
            variant="overline"
            color="primary.main"
            sx={{ letterSpacing: 2, fontWeight: 700 }}
          >
            New quest started
          </Typography>
          <Typography id={titleId} variant="h5" component="h2">
            {quest.name}
          </Typography>
          <Typography
            id={descriptionId}
            variant="body2"
            color="textSecondary"
            sx={{ fontStyle: "italic" }}
          >
            {quest.description}
          </Typography>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Divider />
          {stage ? (
            <>
              <Typography variant="subtitle2" color="primary.main">
                Your next objective
              </Typography>
              <Paper
                variant="outlined"
                sx={{ p: 2, bgcolor: "background.default" }}
              >
                <Stack spacing={1}>
                  <Typography variant="subtitle2">{stage.title}</Typography>
                  {stage.objectives
                    .filter((objective) => !objective.completed)
                    .map((objective) => (
                      <Stack
                        key={objective.id}
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: "center" }}
                      >
                        <Box sx={{ display: "flex", color: "primary.main" }}>
                          <LuCircle size={16} aria-hidden />
                        </Box>
                        <Typography variant="body2">
                          {objective.description}
                        </Typography>
                      </Stack>
                    ))}
                  {stage.guidance && (
                    <Typography variant="body2" color="textSecondary">
                      {stage.guidance}
                    </Typography>
                  )}
                </Stack>
              </Paper>
            </>
          ) : (
            game && (
              <Typography variant="body2" color="success.main">
                All objectives are already fulfilled.
              </Typography>
            )
          )}
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ display: "flex", color: "text.secondary" }}>
              <LuBookOpen size={18} aria-hidden />
            </Box>
            <Typography variant="caption" color="textSecondary">
              Follow your quest progression in the Journal.
            </Typography>
          </Stack>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2, pt: 1 }}>
        <Button fullWidth variant="contained" onClick={onClose}>
          Begin adventure
        </Button>
      </DialogActions>
    </Dialog>
  );
}
