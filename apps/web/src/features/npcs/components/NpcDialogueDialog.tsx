import { gameContent } from "@glodvaka/content";
import type { NpcDefinition } from "@glodvaka/domain";
import {
  getAvailableDialogueChoices,
  getMerchantAccessError,
} from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { LuChevronRight, LuKeyboard, LuStore } from "react-icons/lu";
import { MerchantDialog } from "@/features/merchants/components/MerchantDialog";
import { getAvailableMerchantForNpc } from "@/features/merchants/merchant-catalog";
import { useDeferQuestCompletionNotifications } from "@/features/quests/quest-completion-context";
import { selectDispatch, selectGame, useGameStore } from "@/game";
import { NpcAvatar } from "./NpcAvatar";

interface Props {
  readonly npc: NpcDefinition;
  readonly onClose: () => void;
}

export function NpcDialogueDialog({ npc, onClose }: Props) {
  useDeferQuestCompletionNotifications();
  const game = useGameStore(selectGame);
  const dispatch = useGameStore(selectDispatch);
  const titleId = useId();
  const { dialogue } = npc;

  const [nodeId, setNodeId] = useState(dialogue.entryNodeId);
  const [merchantOpen, setMerchantOpen] = useState(false);
  const merchant = getAvailableMerchantForNpc(game, gameContent, npc.id);
  const merchantAccessError =
    game && merchant
      ? getMerchantAccessError(game, gameContent, merchant)
      : "Trading is unavailable.";

  const node = dialogue.nodes[nodeId];
  const choices =
    game && node ? getAvailableDialogueChoices(game, node, gameContent) : [];

  const contentRef = useRef<HTMLDivElement>(null);

  function selectChoice(choiceIndex: number): void {
    const choice = node?.choices[choiceIndex];

    if (!choice) return;

    const success = dispatch({
      type: "INTERACT_WITH_NPC",
      npcId: npc.id,
      choice: {
        dialogueNodeId: nodeId,
        choiceIndex,
      },
    });

    if (!success) return;

    contentRef.current?.focus();
    setNodeId(choice.nextNodeId);
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (
      event.defaultPrevented ||
      event.repeat ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    if (
      event.target instanceof HTMLElement &&
      (event.target.isContentEditable ||
        event.target.closest("input, textarea, select"))
    ) {
      return;
    }

    if (!/^[1-9]$/.test(event.key)) return;
    const choice = choices[Number(event.key) - 1];
    if (!choice) return;

    event.preventDefault();
    event.stopPropagation();

    selectChoice(choice.choiceIndex);
  }

  if (merchantOpen && merchant) {
    return (
      <MerchantDialog
        merchant={merchant}
        npc={npc}
        onClose={() => setMerchantOpen(false)}
      />
    );
  }

  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={onClose}
      onKeyDownCapture={handleKeyDown}
      aria-labelledby={titleId}
    >
      <DialogTitle component="div">
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <NpcAvatar name={npc.name} size={56} />

          <Box>
            <Typography id={titleId} variant="h6" component="h2">
              {npc.name}
            </Typography>

            <Typography variant="body2" color="textSecondary">
              {npc.title}
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent
        dividers
        ref={contentRef}
        tabIndex={-1}
        sx={{ outline: "none" }}
      >
        <Stack spacing={2.5}>
          <Typography variant="body2" color="textSecondary">
            {npc.description}
          </Typography>

          <Box
            aria-live="polite"
            aria-atomic="true"
            sx={{
              p: 2,
              borderRadius: 1,
              bgcolor: "background.default",
              borderLeft: "3px solid",
              borderColor: "primary.main",
            }}
          >
            <Typography variant="subtitle2" color="primary.main" sx={{ mb: 1 }}>
              {npc.name}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.8,
                fontStyle: "italic",
                whiteSpace: "pre-line",
              }}
            >
              {node?.text ?? "This conversation is unavailable."}
            </Typography>
          </Box>

          {choices.length > 0 ? (
            <Stack spacing={1}>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography variant="caption" color="textSecondary">
                  Choose your response
                </Typography>
                <Typography
                  variant="caption"
                  color="textSecondary"
                  sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                >
                  <LuKeyboard size={16} /> Press 1-9
                </Typography>
              </Stack>

              {choices.map(({ choice, choiceIndex }, index) => (
                <Button
                  key={`${nodeId}:${choice.nextNodeId}:${choice.text}`}
                  variant="outlined"
                  color="primary"
                  fullWidth
                  endIcon={<LuChevronRight size={18} />}
                  onClick={() => selectChoice(choiceIndex)}
                  sx={{
                    justifyContent: "space-between",
                    textAlign: "left",
                    py: 1.25,
                    px: 1.5,
                  }}
                  aria-keyshortcuts={index < 9 ? String(index + 1) : undefined}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "baseline" }}
                  >
                    <Typography variant="body2" color="primary.main">
                      {index + 1}.
                    </Typography>

                    <Typography variant="body2" color="textPrimary">
                      {choice.text}
                    </Typography>
                  </Stack>
                </Button>
              ))}
            </Stack>
          ) : (
            <>
              <Divider />

              <Typography
                variant="caption"
                color="textSecondary"
                sx={{ textAlign: "center" }}
              >
                End of conversation
              </Typography>
            </>
          )}
          {merchant && merchantAccessError && (
            <Typography variant="caption" color="textSecondary">
              {merchantAccessError}
            </Typography>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ flexWrap: "wrap" }}>
        {merchant && (
          <Button
            variant="contained"
            startIcon={<LuStore size={18} />}
            disabled={merchantAccessError !== null}
            onClick={() => setMerchantOpen(true)}
            sx={{ mr: "auto" }}
          >
            Trade
          </Button>
        )}
        <Button onClick={onClose}>Leave conversation</Button>
      </DialogActions>
    </Dialog>
  );
}
