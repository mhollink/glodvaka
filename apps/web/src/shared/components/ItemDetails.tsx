import { gameContent } from "@glodvaka/content";
import {
  countBankItem,
  countInventoryItem,
  type EquipmentSource,
  getUnmetSkillRequirements,
  type ItemDefinition,
  type ItemId,
} from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useId, useState } from "react";
import { LuPackage } from "react-icons/lu";
import { ContentInformationDialog } from "@/features/content-information/ContentInformationDialog.tsx";
import {
  selectDispatch,
  selectEquipment,
  selectEquipmentAccessError,
  selectSkills,
  useGameStore,
} from "@/game";
import { EquipmentBonuses } from "./EquipmentBonuses";
import { ItemIcon } from "./ItemIcon";

interface Props {
  readonly itemId: ItemId | null;
  readonly source: EquipmentSource;
  readonly onClose: () => void;
}

export function ItemDetails({ itemId, source, onClose }: Props) {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));
  const titleId = useId();
  const item = itemId === null ? undefined : gameContent.items[itemId];

  if (!item) {
    return desktop ? <EmptyItemDetails /> : null;
  }

  const details = (
    <ItemDetailsContent
      key={item.id}
      item={item}
      source={source}
      titleId={titleId}
    />
  );

  if (desktop) {
    return (
      <Paper
        component="section"
        aria-label="Item details"
        variant="outlined"
        sx={{ p: 2.5 }}
      >
        {details}
      </Paper>
    );
  }

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={onClose}
      aria-labelledby={titleId}
    >
      <DialogContent>{details}</DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

interface ContentProps {
  readonly item: ItemDefinition;
  readonly source: EquipmentSource;
  readonly titleId: string;
}

function ItemDetailsContent({ item, source, titleId }: ContentProps) {
  const dispatch = useGameStore(selectDispatch);
  const accessError = useGameStore(selectEquipmentAccessError);
  const skills = useGameStore(selectSkills);
  const equippedItems = useGameStore(selectEquipment);
  const [informationOpen, setInformationOpen] = useState(false);

  const backpackQuantity = useGameStore((state) => {
    const backpack = state.game?.character.backpack;

    return backpack ? countInventoryItem(backpack, item.id) : 0;
  });

  const bankQuantity = useGameStore((state) => {
    const bank = state.game?.bank;

    return bank ? countBankItem(bank, item.id) : 0;
  });

  const equipment = item.equipment;

  const alreadyEquipped =
    equipment !== undefined && equippedItems?.[equipment.slot] === item.id;

  const unmetRequirements = getUnmetSkillRequirements(
    skills ?? {},
    equipment?.requirements,
  );

  const availableQuantity = source === "bank" ? bankQuantity : backpackQuantity;

  const canEquip =
    equipment !== undefined &&
    !alreadyEquipped &&
    accessError === null &&
    availableQuantity > 0 &&
    unmetRequirements.length === 0;

  return (
    <Stack spacing={2.5}>
      <Stack spacing={1.5} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 80,
            height: 80,
            bgcolor: "background.default",
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
          }}
        >
          <ItemIcon itemId={item.id} size={48} />
        </Box>

        <Typography id={titleId} variant="h6" sx={{ textAlign: "center" }}>
          {item.name}
        </Typography>

        <Typography variant="caption" color="textSecondary">
          {item.description}
        </Typography>
      </Stack>

      <Divider />

      <Stack spacing={1.5}>
        <QuantityRow label="Backpack" quantity={backpackQuantity} />

        <QuantityRow label="Bank" quantity={bankQuantity} />
      </Stack>

      <Button variant="outlined" onClick={() => setInformationOpen(true)}>
        Sources & uses
      </Button>
      {informationOpen && (
        <ContentInformationDialog
          reference={{ kind: "item", id: item.id }}
          onClose={() => setInformationOpen(false)}
        />
      )}

      {equipment && (
        <>
          <Divider />

          <Typography variant="subtitle2">Equipment statistics</Typography>

          <EquipmentBonuses equipment={equipment} />

          <Button
            fullWidth
            variant="contained"
            disabled={!canEquip}
            onClick={() =>
              dispatch({
                type: "EQUIP_ITEM",
                itemId: item.id,
                source,
              })
            }
          >
            {alreadyEquipped ? "Already equipped" : `Equip from ${source}`}
          </Button>

          {accessError && !alreadyEquipped && (
            <Typography variant="caption" color="textSecondary">
              {accessError}
            </Typography>
          )}
        </>
      )}

      {item.consumable?.kind === "food" && (
        <>
          <Divider />

          <Typography variant="subtitle2">Food</Typography>

          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="body2" color="textSecondary">
              Hitpoints restored
            </Typography>

            <Typography
              variant="body2"
              color="success.main"
              sx={{ fontWeight: 600 }}
            >
              +{item.consumable.heals} HP
            </Typography>
          </Stack>
        </>
      )}
    </Stack>
  );
}

function QuantityRow({
  label,
  quantity,
}: {
  readonly label: string;
  readonly quantity: number;
}) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Typography variant="body2" color="textSecondary">
        {label}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {quantity.toLocaleString()}
      </Typography>
    </Stack>
  );
}

function EmptyItemDetails() {
  return (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Box sx={{ color: "text.secondary" }}>
          <LuPackage size={36} aria-hidden />
        </Box>

        <Typography variant="subtitle2">Item details</Typography>

        <Typography variant="body2" color="textSecondary">
          Select an item to view its information.
        </Typography>
      </Stack>
    </Paper>
  );
}
