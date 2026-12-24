import { gameContent } from "@glodvaka/content";
import type { QuestDefinition } from "@glodvaka/domain";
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
import { type ReactNode, useId } from "react";
import { LuAward, LuCoins } from "react-icons/lu";
import { ItemIcon } from "@/shared/components/ItemIcon";
import { SkillIcon } from "@/shared/components/SkillIcon";

interface Props {
  readonly quest: QuestDefinition;
  readonly onClose: () => void;
}

export function QuestCompletedDialog({ quest, onClose }: Props) {
  const statusId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const { coins, experience = [], items = [] } = quest.rewards;
  const itemQuantities = new Map<string, number>();
  for (const { itemId, quantity } of items.filter(
    (item) => !item.givenDuringQuest,
  )) {
    itemQuantities.set(itemId, (itemQuantities.get(itemId) ?? 0) + quantity);
  }
  const hasRewards =
    (coins ?? 0) > 0 || experience.length > 0 || itemQuantities.size > 0;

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
              animation: "quest-award-reveal 500ms ease-out both",
              "@keyframes quest-award-reveal": {
                from: { opacity: 0, transform: "scale(0.85)" },
                to: { opacity: 1, transform: "scale(1)" },
              },
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            }}
          >
            <LuAward size={40} aria-hidden />
          </Box>
          <Typography
            id={statusId}
            variant="overline"
            color="primary.main"
            sx={{ letterSpacing: 2, fontWeight: 700 }}
          >
            Quest completed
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
      {hasRewards && (
        <DialogContent>
          <Stack spacing={2}>
            <Divider />
            <Typography variant="subtitle2" sx={{ textAlign: "center" }}>
              Rewards received
            </Typography>
            {((coins ?? 0) > 0 || experience.length > 0) && (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(112px, 1fr))",
                  gap: 1,
                }}
              >
                {coins !== undefined && coins > 0 && (
                  <RewardTile
                    icon={<LuCoins size={28} aria-hidden />}
                    value={`+${coins.toLocaleString()}`}
                    label="Coins"
                  />
                )}
                {experience.map(({ skillId, amount }) => (
                  <RewardTile
                    key={skillId}
                    icon={<SkillIcon skillId={skillId} size={28} />}
                    value={`+${amount.toLocaleString()} XP`}
                    label={gameContent.skills[skillId]?.name ?? skillId}
                  />
                ))}
              </Box>
            )}
            {itemQuantities.size > 0 && (
              <Stack spacing={1}>
                {Array.from(itemQuantities, ([itemId, quantity]) => (
                  <Paper
                    key={itemId}
                    variant="outlined"
                    sx={{ p: 1.5, bgcolor: "background.default" }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ alignItems: "center" }}
                    >
                      <ItemIcon itemId={itemId} size={36} />
                      <Typography
                        variant="body2"
                        sx={{ flex: 1, overflowWrap: "anywhere" }}
                      >
                        {gameContent.items[itemId]?.name ?? itemId}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="primary.main"
                        sx={{ fontWeight: 600 }}
                      >
                        +{quantity.toLocaleString()}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
                <Typography
                  variant="caption"
                  color="textSecondary"
                  sx={{ textAlign: "center" }}
                >
                  Item rewards have been deposited into your bank.
                </Typography>
              </Stack>
            )}
          </Stack>
        </DialogContent>
      )}
      <DialogActions sx={{ p: 2, pt: 1 }}>
        <Button fullWidth variant="contained" onClick={onClose}>
          Continue adventure
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function RewardTile({
  icon,
  value,
  label,
}: {
  readonly icon: ReactNode;
  readonly value: string;
  readonly label: string;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{ p: 1.5, bgcolor: "background.default", minWidth: 0 }}
    >
      <Stack spacing={0.75} sx={{ alignItems: "center", textAlign: "center" }}>
        <Box sx={{ display: "flex", color: "primary.main" }}>{icon}</Box>
        <Typography
          variant="h6"
          color="primary.light"
          sx={{ fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" }}
        >
          {value}
        </Typography>
        <Typography variant="caption" color="textSecondary">
          {label}
        </Typography>
      </Stack>
    </Paper>
  );
}
