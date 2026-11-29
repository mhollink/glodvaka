import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { type Inventory, usedInventorySlots } from "@runemark/domain";
import { LuBackpack } from "react-icons/lu";

export function ActivityBackpackStatus({
  backpack,
}: {
  readonly backpack: Inventory;
}) {
  const used = usedInventorySlots(backpack);

  const progress = backpack.capacity > 0 ? (used / backpack.capacity) * 100 : 0;

  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
      <LuBackpack size={18} aria-hidden />

      <Typography variant="caption" color="textSecondary">
        Backpack
      </Typography>

      <LinearProgress
        variant="determinate"
        value={progress}
        color={progress >= 80 ? "warning" : "primary"}
        aria-label="Backpack capacity"
        sx={{ flex: 1 }}
      />

      <Typography
        variant="caption"
        sx={{
          whiteSpace: "nowrap",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {used} / {backpack.capacity}
      </Typography>
    </Stack>
  );
}
