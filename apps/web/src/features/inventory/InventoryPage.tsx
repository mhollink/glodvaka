import { type ItemId, usedInventorySlots } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";
import { LuBackpack } from "react-icons/lu";
import { useScreenView } from "@/analytics/use-screen-view";
import { BackpackUpgradeInfo } from "@/features/inventory/components/BackpackUpgradeInfo.tsx";
import { selectBackpack, useGameStore } from "@/game";
import { ItemDetails } from "@/shared/components/ItemDetails";
import { ItemSlot } from "@/shared/components/ItemSlot";
import { createBackpackSlots } from "./inventory-slots";

export function InventoryPage() {
  useScreenView("backpack");
  const backpack = useGameStore(selectBackpack);

  const [selectedItemId, setSelectedItemId] = useState<ItemId | null>(null);

  const slots = useMemo(
    () => (backpack ? createBackpackSlots(backpack) : []),
    [backpack],
  );

  if (!backpack) return null;

  const usedSlots = usedInventorySlots(backpack);
  const capacity = backpack.capacity;

  const progress = capacity > 0 ? (usedSlots / capacity) * 100 : 0;

  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Box sx={{ color: "primary.main", display: "flex" }}>
          <LuBackpack size={32} aria-hidden />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" component="h1">
            Inventory
          </Typography>

          <Typography variant="body2" color="textSecondary">
            Your carried items and resources.
          </Typography>
        </Box>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) 280px",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <Paper variant="outlined" sx={{ p: 2 }}>
          <Stack spacing={2}>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="h6">Backpack</Typography>

              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ fontVariantNumeric: "tabular-nums" }}
              >
                {usedSlots} / {capacity} slots
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={progress}
              color={usedSlots >= capacity ? "warning" : "primary"}
              aria-label="Backpack capacity"
            />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(4, minmax(0, 1fr))",
                  sm: "repeat(8, minmax(0, 1fr))",
                },
                gap: 1,
              }}
            >
              {slots.map((slot) => (
                <ItemSlot
                  key={slot.id}
                  item={slot.item}
                  selected={slot.item?.itemId === selectedItemId}
                  onSelect={setSelectedItemId}
                />
              ))}
            </Box>

            <Typography variant="caption" color="textSecondary">
              {capacity - usedSlots} slots available
            </Typography>

            <BackpackUpgradeInfo />
          </Stack>
        </Paper>

        <ItemDetails
          itemId={selectedItemId}
          source="backpack"
          onClose={() => setSelectedItemId(null)}
        />
      </Box>
    </Stack>
  );
}
