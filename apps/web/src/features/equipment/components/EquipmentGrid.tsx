import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import {
  type Equipment,
  type EquipmentSlot,
  hasTwoHandedWeapon,
} from "@runemark/domain";
import { LuLock } from "react-icons/lu";
import { ItemIcon } from "@/shared/components/ItemIcon";
import { equipmentSlotOrder, equipmentSlots } from "../equipment-slots";

interface Props {
  readonly equipment: Equipment;
  readonly onSelect: (slot: EquipmentSlot) => void;
}

export function EquipmentGrid({ equipment, onSelect }: Props) {
  const twoHanded = hasTwoHandedWeapon(equipment, gameContent.items);

  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Stack spacing={2}>
        <Typography variant="h6">Equipped items</Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 1.5,
          }}
        >
          {equipmentSlotOrder.map((slot) => {
            const itemId = equipment[slot];
            const item = itemId ? gameContent.items[itemId] : undefined;

            const occupiedByWeapon = slot === "off-hand" && twoHanded;

            const presentation = equipmentSlots[slot];
            const Icon = presentation.icon;

            const label =
              item?.name ?? (occupiedByWeapon ? "Two-handed weapon" : "Empty");

            return (
              <ButtonBase
                key={slot}
                aria-label={`${presentation.label}: ${label}`}
                onClick={() => onSelect(slot)}
                sx={{
                  gridColumn: slot === "boots" ? 2 : "auto",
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
          })}
        </Box>

        <Typography variant="caption" color="textSecondary">
          Select an equipment slot to inspect or change its item.
        </Typography>
      </Stack>
    </Paper>
  );
}
