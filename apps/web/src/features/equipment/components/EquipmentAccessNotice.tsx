import { gameContent } from "@glodvaka/content";
import { findNearestBank, routeDuration } from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo } from "react";
import { LuFootprints } from "react-icons/lu";
import {
  selectEquipmentAccessError,
  selectHasActiveOperation,
  selectNodeId,
  selectStopActivity,
  selectTravelTo,
  useGameStore,
} from "@/game";
import { formatDuration } from "@/shared/utils/format-duration";

export function EquipmentAccessNotice() {
  const nodeId = useGameStore(selectNodeId);
  const accessError = useGameStore(selectEquipmentAccessError);

  const hasActiveOperation = useGameStore(selectHasActiveOperation);

  const travelDestination = useGameStore(
    (state) => state.game?.standaloneTravel?.destinationId,
  );

  const travelTo = useGameStore(selectTravelTo);
  const stop = useGameStore(selectStopActivity);

  const route = useMemo(
    () => (nodeId ? findNearestBank(gameContent, nodeId) : null),
    [nodeId],
  );

  const location = nodeId ? gameContent.locations[nodeId] : undefined;

  const atBank = location?.facilities?.includes("bank") ?? false;

  if (!accessError) {
    return (
      <Alert severity="success">
        Equipment management available at {location?.name}.
      </Alert>
    );
  }

  const bankId = route?.at(-1)?.toId;
  const bank = bankId ? gameContent.locations[bankId] : undefined;

  const alreadyTravelingToBank =
    travelDestination !== undefined &&
    gameContent.locations[travelDestination]?.facilities?.includes("bank");

  return (
    <Alert severity="warning">
      <Stack spacing={1.5}>
        <Typography variant="body2">{accessError}</Typography>

        {alreadyTravelingToBank ? (
          <Typography variant="caption">
            Equipment management will become available when you arrive at the
            bank.
          </Typography>
        ) : atBank && hasActiveOperation ? (
          <Button
            size="small"
            variant="outlined"
            color="warning"
            onClick={stop}
            sx={{ alignSelf: "flex-start" }}
          >
            Stop current activity
          </Button>
        ) : bank && route ? (
          <>
            <Typography variant="caption">
              Nearest bank: {bank.name}
              {" · "}
              {formatDuration(routeDuration(route))}
            </Typography>

            {hasActiveOperation && (
              <Typography variant="caption">
                Traveling will replace your current activity or journey.
              </Typography>
            )}

            <Button
              size="small"
              variant="contained"
              startIcon={<LuFootprints size={16} />}
              onClick={() => travelTo(bank.id)}
              sx={{ alignSelf: "flex-start" }}
            >
              Travel to bank
            </Button>
          </>
        ) : (
          <Typography variant="caption">
            No accessible bank was found.
          </Typography>
        )}
      </Stack>
    </Alert>
  );
}
