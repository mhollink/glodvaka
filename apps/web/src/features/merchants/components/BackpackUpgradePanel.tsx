import { gameContent } from "@glodvaka/content";
import type { BackpackUpgradeOffer } from "@glodvaka/engine";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuBackpack } from "react-icons/lu";

interface Props {
  readonly capacity: number;
  readonly offer: BackpackUpgradeOffer | null;
  readonly onBuy: () => void;
}

export function BackpackUpgradePanel({ capacity, offer, onBuy }: Props) {
  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack spacing={1}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <LuBackpack size={24} aria-hidden />
          <Typography variant="subtitle2">Backpack upgrades</Typography>
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Current capacity: {capacity} slots
        </Typography>
        {offer ? (
          <>
            <Typography variant="body2">
              Upgrade to {offer.capacity} slots ·{" "}
              {offer.price === 0
                ? "Free"
                : `${offer.price.toLocaleString()} coins`}
            </Typography>
            {offer.requirements?.map((requirement) =>
              requirement.kind === "skill-level" ? (
                <Typography
                  key={requirement.skillId}
                  variant="caption"
                  color="textSecondary"
                >
                  Requires{" "}
                  {gameContent.skills[requirement.skillId]?.name ??
                    requirement.skillId}{" "}
                  level {requirement.level}
                </Typography>
              ) : null,
            )}
            {offer.accessError && (
              <Typography variant="caption" color="textSecondary">
                {offer.accessError}
              </Typography>
            )}
            <Button
              variant="outlined"
              disabled={offer.accessError !== null}
              onClick={onBuy}
              sx={{ alignSelf: "flex-start" }}
            >
              {offer.price === 0 ? "Claim free upgrade" : "Buy upgrade"}
            </Button>
          </>
        ) : (
          <Typography variant="body2" color="textSecondary">
            Maximum capacity reached.
          </Typography>
        )}
      </Stack>
    </Paper>
  );
}
