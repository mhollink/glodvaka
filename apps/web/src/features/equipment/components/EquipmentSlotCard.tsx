import type { EquipmentSlot, ItemDefinition } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuLock } from "react-icons/lu";
import { ItemIcon } from "@/shared/components/ItemIcon";
import { equipmentSlots } from "../equipment-slots";

interface EquipmentSlotCardProps {
  slot: EquipmentSlot;
  item?: ItemDefinition;
  twoHanded?: boolean;
  onSelect: (slot: EquipmentSlot) => void;
}

export function EquipmentSlotCard({
  slot,
  item,
  twoHanded,
  onSelect,
}: EquipmentSlotCardProps) {
  const presentation = equipmentSlots[slot];
  const Icon = presentation.icon;

  const occupiedByWeapon = slot === "off-hand" && twoHanded;
  const label =
    item?.name ?? (occupiedByWeapon ? "Two-handed weapon" : "Empty");

  return (
    <ButtonBase
      key={slot}
      aria-label={`${presentation.label}: ${label}`}
      onClick={() => onSelect(slot)}
      sx={{
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 116,
        border: 1,
        borderColor: item ? "text.secondary" : "divider",
        bgcolor: "background.default",
        borderRadius: 2,
        p: 1.5,
        "&:hover": {
          borderColor: "primary.main",
          bgcolor: "action.hover",
        },
        "&.Mui-focusVisible": {
          outline: "2px solid",
          outlineColor: "primary.main",
        },
      }}
    >
      <Stack
        spacing={1}
        sx={{
          alignItems: "center",
          width: "100%",
        }}
      >
        <Typography variant="caption" color="textSecondary">
          {presentation.label}
        </Typography>

        {item ? (
          <ItemIcon itemId={item.id} size={36} />
        ) : (
          <Box
            sx={{
              display: "flex",
              color: "text.disabled",
            }}
          >
            {occupiedByWeapon ? (
              <LuLock size={30} aria-hidden />
            ) : (
              <Icon size={30} aria-hidden />
            )}
          </Box>
        )}

        <Typography
          variant="caption"
          color={item ? "textPrimary" : "textSecondary"}
          sx={{ textAlign: "center" }}
        >
          {label}
        </Typography>
      </Stack>
    </ButtonBase>
  );
}
