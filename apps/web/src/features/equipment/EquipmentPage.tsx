import { gameContent } from "@glodvaka/content";
import type { EquipmentSlot } from "@glodvaka/domain";
import { getPlayerCombatStats } from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { usePostHog } from "@posthog/react";
import { useState } from "react";
import { LuShield } from "react-icons/lu";
import {
  selectBank,
  selectCharacter,
  selectDismissCommandError,
  useGameStore,
} from "@/game";
import { CharacterCombatStats } from "./components/CharacterCombatStats";
import { EquipmentAccessNotice } from "./components/EquipmentAccessNotice";
import { EquipmentGrid } from "./components/EquipmentGrid";
import { EquipmentSelectionDialog } from "./components/EquipmentSelectionDialog";

export function EquipmentPage() {
  const posthog = usePostHog();
  const character = useGameStore(selectCharacter);
  const bank = useGameStore(selectBank);

  const dismissError = useGameStore(selectDismissCommandError);

  const [selectedSlot, setSelectedSlot] = useState<EquipmentSlot | null>(null);

  if (!character || !bank) return null;

  const stats = getPlayerCombatStats(character, gameContent.items);

  posthog.capture("screen_viewed", { screen: "equipment" });

  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Box sx={{ color: "primary.main", display: "flex" }}>
          <LuShield size={32} aria-hidden />
        </Box>

        <Box>
          <Typography variant="h5" component="h1">
            Equipment
          </Typography>

          <Typography variant="body2" color="textSecondary">
            Manage your equipped items and character statistics.
          </Typography>
        </Box>
      </Stack>

      <EquipmentAccessNotice />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) 320px",
            lg: "minmax(0, 1fr) 380px",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <EquipmentGrid
          equipment={character.equipment}
          onSelect={(slot) => {
            dismissError();
            setSelectedSlot(slot);
          }}
        />

        <CharacterCombatStats
          stats={stats}
          backpackCapacity={character.backpack.capacity}
        />
      </Box>

      {selectedSlot !== null && (
        <EquipmentSelectionDialog
          key={selectedSlot}
          slot={selectedSlot}
          character={character}
          bank={bank}
          onClose={() => {
            dismissError();
            setSelectedSlot(null);
          }}
        />
      )}
    </Stack>
  );
}
