import { gameContent } from "@glodvaka/content";
import type {
  ItemId,
  MerchantDefinition,
  NpcDefinition,
} from "@glodvaka/domain";
import {
  getBackpackUpgradeOffer,
  getMerchantAccessError,
} from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useId, useState } from "react";
import { LuArrowLeft, LuCoins, LuStore } from "react-icons/lu";
import { ContentInformationDialog } from "@/features/content-information/ContentInformationDialog";
import {
  selectCommandError,
  selectDismissCommandError,
  selectDispatch,
  selectGame,
  useGameStore,
} from "@/game";
import { ItemIcon } from "@/shared/components/ItemIcon";
import {
  getMaxTradeQuantity,
  getMerchantEntries,
  type MerchantEntry,
  parseTradeQuantity,
  type TradeDirection,
} from "../merchant-catalog";
import { BackpackUpgradePanel } from "./BackpackUpgradePanel";

interface Props {
  readonly merchant: MerchantDefinition;
  readonly npc: NpcDefinition;
  readonly onClose: () => void;
}

const quantityPresets = [1, 5, 10, 50, 100] as const;

export function MerchantDialog({ merchant, npc, onClose }: Props) {
  const game = useGameStore(selectGame);
  const dispatch = useGameStore(selectDispatch);
  const commandError = useGameStore(selectCommandError);
  const dismissError = useGameStore(selectDismissCommandError);
  const titleId = useId();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const [direction, setDirection] = useState<TradeDirection>("buy");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<ItemId | null>(null);
  const [quantityInput, setQuantityInput] = useState("1");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [dispatchFailed, setDispatchFailed] = useState(false);
  const [infoItemId, setInfoItemId] = useState<ItemId | null>(null);

  const accessError = game
    ? getMerchantAccessError(game, gameContent, merchant)
    : "The game is not ready.";
  const coins = game?.character.coins ?? 0;
  const upgrade = game
    ? getBackpackUpgradeOffer(game, gameContent, merchant)
    : null;
  const entries = game
    ? getMerchantEntries(
        merchant,
        gameContent.items,
        game.bank,
        direction,
        query,
      )
    : [];
  // Do not automatically select a different item when a sale empties the bank.
  const selected = entries.find((entry) => entry.item.id === selectedId);
  const maxQuantity = selected
    ? getMaxTradeQuantity(
        direction,
        selected.unitPrice,
        coins,
        selected.bankQuantity,
      )
    : 0;
  const quantity = parseTradeQuantity(quantityInput);
  const validQuantity = quantity !== null && quantity <= maxQuantity;
  const total =
    selected && validQuantity && quantity !== null
      ? selected.unitPrice * quantity
      : null;
  const canTrade = accessError === null && total !== null;

  function clearFeedback() {
    dismissError();
    setFeedback(null);
    setDispatchFailed(false);
  }

  function changeDirection(next: TradeDirection) {
    clearFeedback();
    setDirection(next);
    setQuery("");
    setSelectedId(null);
    setQuantityInput("1");
  }

  function selectItem(itemId: ItemId) {
    clearFeedback();
    setSelectedId(itemId);
    setQuantityInput("1");
  }

  function changeQuantity(value: string) {
    clearFeedback();
    setQuantityInput(value);
  }

  function upgradeBackpack() {
    if (!upgrade || upgrade.accessError !== null) return;
    clearFeedback();
    const success = dispatch({
      type: "BUY_BACKPACK_UPGRADE",
      merchantId: merchant.id,
      capacity: upgrade.capacity,
    });
    setDispatchFailed(!success);
    if (success)
      setFeedback(`Backpack capacity increased to ${upgrade.capacity} slots.`);
  }

  function trade() {
    if (!canTrade || !selected || quantity === null || total === null) return;

    const success = dispatch({
      type: direction === "buy" ? "BUY_ITEM" : "SELL_ITEM",
      merchantId: merchant.id,
      itemId: selected.item.id,
      quantity,
    });

    setDispatchFailed(!success);
    setFeedback(
      success
        ? `${direction === "buy" ? "Purchased" : "Sold"} ${quantity.toLocaleString()} × ${selected.item.name} for ${total.toLocaleString()} coins.`
        : null,
    );

    if (success) {
      setQuantityInput("1");
      if (direction === "sell" && quantity === selected.bankQuantity) {
        setSelectedId(null);
      }
    }
  }

  return (
    <>
      <Dialog
        open
        fullWidth
        fullScreen={fullScreen}
        maxWidth="md"
        onClose={onClose}
        aria-labelledby={titleId}
      >
        <DialogTitle component="div">
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <LuStore size={26} aria-hidden />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography id={titleId} variant="h6" component="h2">
                Trade with {npc.name}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {npc.title}
              </Typography>
            </Box>
            <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
              <LuCoins size={20} aria-hidden />
              <Typography
                variant="subtitle2"
                aria-label="Available coins"
                sx={{ fontVariantNumeric: "tabular-nums" }}
              >
                {coins.toLocaleString()} coins
              </Typography>
            </Stack>
          </Stack>
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2}>
            {accessError && <Alert severity="info">{accessError}</Alert>}
            {dispatchFailed && (
              <Alert severity="error" onClose={clearFeedback}>
                {commandError ?? "Unable to complete the transaction."}
              </Alert>
            )}
            {feedback && (
              <Alert severity="success" onClose={() => setFeedback(null)}>
                {feedback}
              </Alert>
            )}

            {merchant.backpackUpgrades && game && (
              <BackpackUpgradePanel
                capacity={game.character.backpack.capacity}
                offer={upgrade}
                onBuy={upgradeBackpack}
              />
            )}

            <ToggleButtonGroup
              fullWidth
              exclusive
              size="small"
              value={direction}
              aria-label="Trade direction"
              onChange={(_, value: TradeDirection | null) => {
                if (value) changeDirection(value);
              }}
            >
              <ToggleButton value="buy">Buy items</ToggleButton>
              <ToggleButton value="sell">Sell items</ToggleButton>
            </ToggleButtonGroup>

            <Typography variant="body2" color="textSecondary">
              {direction === "buy"
                ? "Purchased items are delivered directly to your bank."
                : "Only items in your bank that this merchant accepts are shown."}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "minmax(0, 1fr) minmax(0, 1fr)",
                },
                alignItems: "start",
                gap: 2,
              }}
            >
              <Stack spacing={1}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search items"
                  value={query}
                  onChange={(event) => {
                    clearFeedback();
                    setQuery(event.target.value);
                    setSelectedId(null);
                    setQuantityInput("1");
                  }}
                />
                <Typography variant="caption" color="textSecondary">
                  {entries.length.toLocaleString()} item types
                </Typography>

                {entries.length === 0 ? (
                  <Alert severity="info">
                    {query.trim()
                      ? "No matching items."
                      : direction === "sell"
                        ? "You have no banked items this merchant accepts."
                        : "This merchant has no items for sale."}
                  </Alert>
                ) : (
                  <List
                    component="div"
                    role="group"
                    disablePadding
                    aria-label="Merchant items"
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 0.75,
                      maxHeight: { xs: 232, sm: 420 },
                      overflowY: "auto",
                      p: 0.5,
                    }}
                  >
                    {entries.map((entry) => (
                      <MerchantItemRow
                        key={entry.item.id}
                        entry={entry}
                        selected={entry.item.id === selectedId}
                        onSelect={() => selectItem(entry.item.id)}
                      />
                    ))}
                  </List>
                )}
              </Stack>

              <Paper
                variant="outlined"
                sx={{ p: selected ? 2 : 1.25, minWidth: 0 }}
              >
                {selected ? (
                  <Stack spacing={2}>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ alignItems: "center" }}
                    >
                      <ItemIcon itemId={selected.item.id} size={44} />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle1">
                          {selected.item.name}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {selected.bankQuantity.toLocaleString()} in bank
                        </Typography>
                      </Box>
                    </Stack>

                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => setInfoItemId(selected.item.id)}
                    >
                      Item information
                    </Button>
                    <Divider />

                    <PriceRow
                      label="Price per item"
                      amount={selected.unitPrice}
                    />

                    <TextField
                      fullWidth
                      size="small"
                      label="Quantity"
                      value={quantityInput}
                      onChange={(event) => changeQuantity(event.target.value)}
                      error={!validQuantity && maxQuantity > 0}
                      helperText={`Maximum: ${maxQuantity.toLocaleString()}`}
                      slotProps={{ htmlInput: { inputMode: "numeric" } }}
                    />
                    <Stack
                      direction="row"
                      spacing={0.75}
                      useFlexGap
                      sx={{ flexWrap: "wrap" }}
                    >
                      {quantityPresets.map((preset) => (
                        <Button
                          key={preset}
                          size="small"
                          variant={
                            quantity === preset ? "contained" : "outlined"
                          }
                          disabled={preset > maxQuantity}
                          onClick={() => changeQuantity(String(preset))}
                          sx={{ minWidth: 0 }}
                        >
                          {preset}
                        </Button>
                      ))}
                      <Button
                        size="small"
                        variant="outlined"
                        disabled={maxQuantity === 0}
                        onClick={() => changeQuantity(String(maxQuantity))}
                        sx={{ minWidth: 0 }}
                      >
                        Max
                      </Button>
                    </Stack>
                    {maxQuantity === 0 && (
                      <Typography variant="caption" color="textSecondary">
                        {direction === "buy" && coins < selected.unitPrice
                          ? "You do not have enough coins."
                          : "This transaction would exceed the available balance or storage limit."}
                      </Typography>
                    )}
                    <Divider />
                    <Box aria-live="polite" aria-atomic="true">
                      <PriceRow
                        label={
                          direction === "buy" ? "Total cost" : "Total proceeds"
                        }
                        amount={total}
                      />
                    </Box>
                    <Button
                      fullWidth
                      variant="contained"
                      disabled={!canTrade}
                      onClick={trade}
                    >
                      {direction === "buy" ? "Buy" : "Sell"}
                      {validQuantity && quantity !== null
                        ? ` ${quantity.toLocaleString()}`
                        : " items"}
                    </Button>
                  </Stack>
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    Select an item to view its price and choose a quantity.
                  </Typography>
                )}
              </Paper>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button startIcon={<LuArrowLeft size={18} />} onClick={onClose}>
            Back to conversation
          </Button>
        </DialogActions>
      </Dialog>
      {infoItemId && (
        <ContentInformationDialog
          reference={{ kind: "item", id: infoItemId }}
          onClose={() => setInfoItemId(null)}
        />
      )}
    </>
  );
}

function MerchantItemRow({
  entry,
  selected,
  onSelect,
}: {
  readonly entry: MerchantEntry;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <ListItemButton
      component="button"
      selected={selected}
      aria-pressed={selected}
      onClick={onSelect}
      sx={{
        width: "100%",
        flexShrink: 0,
        border: 1,
        borderColor: "divider",
        borderRadius: 1.5,
        textAlign: "left",
        gap: 1,
        "&.Mui-selected": { borderColor: "primary.main" },
      }}
    >
      <ItemIcon itemId={entry.item.id} size={32} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2">{entry.item.name}</Typography>
        <Typography variant="caption" color="textSecondary">
          {entry.bankQuantity.toLocaleString()} in bank
        </Typography>
      </Box>
      <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
        <LuCoins size={16} aria-hidden />
        <Typography variant="body2" sx={{ fontVariantNumeric: "tabular-nums" }}>
          {entry.unitPrice.toLocaleString()}
        </Typography>
      </Stack>
    </ListItemButton>
  );
}

function PriceRow({
  label,
  amount,
}: {
  readonly label: string;
  readonly amount: number | null;
}) {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ justifyContent: "space-between", alignItems: "center" }}
    >
      <Typography variant="body2" color="textSecondary">
        {label}
      </Typography>
      <Typography
        variant="subtitle2"
        sx={{ fontVariantNumeric: "tabular-nums" }}
      >
        {amount === null ? "Unavailable" : `${amount.toLocaleString()} coins`}
      </Typography>
    </Stack>
  );
}
