import { gameContent } from "@glodvaka/content";
import {
  type BankStorage,
  type Character,
  type EquipmentSlot,
  getEquipmentChange,
} from "@glodvaka/domain";
import { getPlayerCombatStats } from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ContentInformationDialog } from "@/features/content-information/ContentInformationDialog";
import {
  selectCommandError,
  selectDismissCommandError,
  selectDispatch,
  selectEquipmentAccessError,
  useGameStore,
} from "@/game";
import { EquipmentBonuses } from "@/shared/components/EquipmentBonuses";
import { ItemIcon } from "@/shared/components/ItemIcon";
import { getEquipmentOptions } from "../equipment-catalog";
import { equipmentSlots } from "../equipment-slots";
import { CombatStatRows } from "./CharacterCombatStats";

interface Props {
  readonly slot: EquipmentSlot;
  readonly character: Character;
  readonly bank: BankStorage;
  readonly onClose: () => void;
}

export function EquipmentSelectionDialog({
  slot,
  character,
  bank,
  onClose,
}: Props) {
  const dispatch = useGameStore(selectDispatch);
  const accessError = useGameStore(selectEquipmentAccessError);
  const commandError = useGameStore(selectCommandError);
  const dismissError = useGameStore(selectDismissCommandError);

  const options = getEquipmentOptions(character, bank, gameContent.items, slot);
  const equippedId = character.equipment[slot];

  const [selectedId, setSelectedId] = useState(
    () => equippedId ?? options[0]?.item.id,
  );
  const [infoItemId, setInfoItemId] = useState<string | null>(null);

  const selected =
    options.find((option) => option.item.id === selectedId) ??
    options.find((option) => option.equipped) ??
    options[0];
  const equipment = selected?.item.equipment;

  const change =
    selected && !selected.equipped && selected.unmetRequirements.length === 0
      ? getEquipmentChange(character, selected.item.id, gameContent.items)
      : null;

  const currentStats = getPlayerCombatStats(character, gameContent.items);

  const comparison = change
    ? getPlayerCombatStats(
        {
          ...character,
          equipment: change.equipment,
        },
        gameContent.items,
      )
    : null;

  const canEquip =
    accessError === null && selected !== undefined && change !== null;

  function handleEquip() {
    if (!canEquip || !selected) return;

    dispatch({
      type: "EQUIP_ITEM",
      itemId: selected.item.id,
      source: selected.bankQuantity > 0 ? "bank" : "backpack",
    });
  }

  function handleUnequip() {
    if (accessError || !equippedId) return;

    dispatch({
      type: "UNEQUIP_ITEM",
      slot,
    });
  }

  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={onClose}
      aria-labelledby="equipment-selection-title"
    >
      <DialogTitle id="equipment-selection-title">
        {equipmentSlots[slot].label} equipment
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {accessError && <Alert severity="info">{accessError}</Alert>}

          {commandError && (
            <Alert severity="error" onClose={dismissError}>
              {commandError}
            </Alert>
          )}

          {options.length === 0 ? (
            <Alert severity="info">
              You do not own any equipment for this slot.
            </Alert>
          ) : (
            <List
              disablePadding
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              {options.map((option) => (
                <ListItemButton
                  key={option.item.id}
                  component="button"
                  selected={selected?.item.id === option.item.id}
                  aria-pressed={selected?.item.id === option.item.id}
                  onClick={() => {
                    dismissError();
                    setSelectedId(option.item.id);
                  }}
                  sx={{
                    width: "100%",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 1.5,
                    gap: 1.5,
                    textAlign: "left",
                    "&.Mui-selected": {
                      borderColor: "primary.main",
                    },
                  }}
                >
                  <ItemIcon itemId={option.item.id} size={32} />

                  <Stack spacing={0.25} sx={{ flex: 1 }}>
                    <Typography variant="subtitle2">
                      {option.item.name}
                    </Typography>

                    <Typography variant="caption" color="textSecondary">
                      Bank: {option.bankQuantity}
                      {" · "}
                      Backpack: {option.backpackQuantity}
                    </Typography>

                    {option.unmetRequirements.length > 0 && (
                      <Typography variant="caption" color="warning.main">
                        Skill requirements not met
                      </Typography>
                    )}
                  </Stack>

                  {option.equipped && (
                    <Typography variant="caption" color="success.main">
                      Equipped
                    </Typography>
                  )}
                </ListItemButton>
              ))}
            </List>
          )}

          {equipment && (
            <>
              <Divider />

              <Typography variant="subtitle2">Item statistics</Typography>

              <EquipmentBonuses equipment={equipment} />
            </>
          )}

          {comparison && (
            <>
              <Divider />

              <Typography variant="subtitle2">
                Resulting character statistics
              </Typography>

              <CombatStatRows stats={currentStats} comparison={comparison} />
            </>
          )}

          {!!change?.displacedItems.length && (
            <Alert severity="warning">
              {change.displacedItems
                .map((id) => gameContent.items[id]?.name ?? id)
                .join(", ")}{" "}
              will be returned to the bank.
            </Alert>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ flexWrap: "wrap" }}>
        {equippedId && (
          <Button
            color="error"
            disabled={accessError !== null}
            onClick={handleUnequip}
            sx={{ mr: "auto" }}
          >
            Unequip
          </Button>
        )}

        {selected && (
          <Button onClick={() => setInfoItemId(selected.item.id)}>
            Item information
          </Button>
        )}
        <Button onClick={onClose}>Done</Button>

        <Button variant="contained" disabled={!canEquip} onClick={handleEquip}>
          {selected?.equipped ? "Equipped" : "Equip"}
        </Button>
      </DialogActions>
      {infoItemId && (
        <ContentInformationDialog
          reference={{ kind: "item", id: infoItemId }}
          onClose={() => setInfoItemId(null)}
        />
      )}
    </Dialog>
  );
}
