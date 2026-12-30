import { gameContent } from "@glodvaka/content";
import {
  type Equipment,
  type EquipmentSlot,
  hasTwoHandedWeapon,
} from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuLock } from "react-icons/lu";
import { EquipmentSlotCard } from "@/features/equipment/components/EquipmentSlotCard.tsx";
import { equipmentSlotOrder, toolbeltSlotOrder } from "../equipment-slots";

interface Props {
  readonly equipment: Equipment;
  readonly onSelect: (slot: EquipmentSlot) => void;
}

export function EquipmentGrid({ equipment, onSelect }: Props) {
  const twoHanded = hasTwoHandedWeapon(equipment, gameContent.items);

  function renderSlot(slot: EquipmentSlot) {
    const itemId = equipment[slot];
    const item = itemId ? gameContent.items[itemId] : undefined;

    return (
      <EquipmentSlotCard
        slot={slot}
        item={item}
        twoHanded={twoHanded}
        onSelect={onSelect}
      />
    );
  }

  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Stack spacing={2}>
        <Typography variant="h6">Equipped items</Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
            gridTemplateAreas: `
              ". . head head . ."
              ". neck neck ammo ammo ."
              "main-hand main-hand chest chest off-hand off-hand"
              "gloves gloves legs legs ring ring"
              ". . boots boots . ."
            `,
            gap: { xs: 1, sm: 1.5 },
          }}
        >
          {equipmentSlotOrder.map((slot) => (
            <Box key={slot} sx={{ gridArea: slot, minWidth: 0 }}>
              {renderSlot(slot)}
            </Box>
          ))}

          <Box sx={{ gridArea: "ammo", minWidth: 0 }}>
            <AmmunitionPlaceholder />
          </Box>
        </Box>

        <Divider />

        <Typography variant="h6">Toolbelt</Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: { xs: 1, sm: 1.5 },
          }}
        >
          {toolbeltSlotOrder.map((slot) => (
            <Box key={slot} sx={{ minWidth: 0 }}>
              {renderSlot(slot)}
            </Box>
          ))}
        </Box>

        <Typography variant="caption" color="textSecondary">
          Select an equipment slot to inspect or change its item.
        </Typography>
      </Stack>
    </Paper>
  );
}

function AmmunitionPlaceholder() {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        minHeight: 116,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.default",
        borderRadius: 2,
        display: "grid",
        placeItems: "center",
        opacity: 0.5,
      }}
    >
      <Stack spacing={1} sx={{ alignItems: "center" }}>
        <Typography variant="caption" color="textSecondary">
          Ammo
        </Typography>

        <LuLock size={30} aria-hidden />

        <Typography variant="caption" color="textSecondary">
          Unavailable
        </Typography>
      </Stack>
    </Box>
  );
}
