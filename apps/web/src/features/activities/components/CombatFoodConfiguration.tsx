import { gameContent } from "@glodvaka/content";
import {
  countBankItem,
  countInventoryItem,
  type CombatFoodConfiguration as FoodConfiguration,
} from "@glodvaka/domain";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import MenuItem from "@mui/material/MenuItem";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  selectBackpack,
  selectBank,
  selectMaxHitpoints,
  useGameStore,
} from "@/game";
import { ItemIcon } from "@/shared/components/ItemIcon";

interface Props {
  readonly value: FoodConfiguration | undefined;
  readonly maxQuantity: number;
  readonly onChange: (value: FoodConfiguration | undefined) => void;
}

export function CombatFoodConfiguration({
  value,
  maxQuantity,
  onChange,
}: Props) {
  const backpack = useGameStore(selectBackpack);
  const bank = useGameStore(selectBank);
  const maxHitpoints = useGameStore(selectMaxHitpoints) ?? 1;

  const foods = Object.values(gameContent.items)
    .filter((item) => item.consumable?.kind === "food" && !item.stackable)
    .map((item) => ({
      item,
      available:
        (bank ? countBankItem(bank, item.id) : 0) +
        (backpack ? countInventoryItem(backpack, item.id) : 0),
    }))
    .filter(({ item, available }) => available > 0 || item.id === value?.itemId)
    .sort(
      (a, b) =>
        (b.item.consumable?.heals ?? 0) - (a.item.consumable?.heals ?? 0) ||
        a.item.name.localeCompare(b.item.name),
    );

  const selected = foods.find(({ item }) => item.id === value?.itemId);
  const food = selected?.item.consumable;
  const healing = food?.kind === "food" ? food.heals : 0;
  const canConfigure = maxQuantity > 0 && maxHitpoints > 1;

  function selectFood(itemId: string) {
    if (!itemId) {
      onChange(undefined);
      return;
    }

    if (!canConfigure) return;

    onChange({
      itemId,
      quantity: value?.quantity ?? Math.min(8, maxQuantity),
      autoEatThreshold:
        value?.autoEatThreshold ?? Math.max(1, Math.floor(maxHitpoints / 2)),
    });
  }

  return (
    <Stack spacing={2.5}>
      <Divider />

      <Typography variant="subtitle2">Combat preparation</Typography>

      {!value && (
        <Alert severity="error">
          Your character will fight without automatic healing and may die!
        </Alert>
      )}

      <TextField
        select
        fullWidth
        label="Food"
        value={value?.itemId ?? ""}
        onChange={(event) => selectFood(event.target.value)}
      >
        <MenuItem value="">No food</MenuItem>

        {foods.map(({ item, available }) => (
          <MenuItem
            key={item.id}
            value={item.id}
            disabled={!canConfigure || available === 0}
          >
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", width: "100%" }}
            >
              <ItemIcon itemId={item.id} />

              <Stack spacing={0} sx={{ flex: 1 }}>
                <Typography variant="body2">{item.name}</Typography>

                <Typography variant="caption" color="textSecondary">
                  Restores {item.consumable?.heals} HP
                </Typography>
              </Stack>

              <Typography variant="caption" color="textSecondary">
                {available.toLocaleString()} available
              </Typography>
            </Stack>
          </MenuItem>
        ))}
      </TextField>

      {value && (
        <>
          <Stack spacing={1}>
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography variant="body2">Food per trip</Typography>

              <Typography variant="subtitle2">{value.quantity}</Typography>
            </Stack>

            <Slider
              aria-label="Food per trip"
              min={1}
              max={Math.max(2, maxQuantity)}
              step={1}
              disabled={maxQuantity <= 1}
              value={value.quantity}
              valueLabelDisplay="auto"
              onChange={(_, quantity) => {
                if (typeof quantity !== "number") return;

                onChange({
                  ...value,
                  quantity,
                });
              }}
            />

            <FoodBackpackPreview
              itemId={value.itemId}
              quantity={value.quantity}
              capacity={backpack?.capacity ?? 0}
            />
          </Stack>

          <Stack spacing={1}>
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography variant="body2">Auto-eat threshold</Typography>

              <Typography variant="subtitle2" color="success.main">
                {value.autoEatThreshold} HP
              </Typography>
            </Stack>

            <Slider
              aria-label="Auto-eat threshold"
              color="success"
              min={1}
              max={Math.max(2, maxHitpoints - 1)}
              disabled={maxHitpoints <= 2}
              step={1}
              value={value.autoEatThreshold}
              valueLabelDisplay="auto"
              onChange={(_, autoEatThreshold) => {
                if (typeof autoEatThreshold !== "number") {
                  return;
                }

                onChange({
                  ...value,
                  autoEatThreshold,
                });
              }}
            />

            <Typography variant="caption" color="textSecondary">
              Automatically eat at {value.autoEatThreshold}
              {" HP or below."}
            </Typography>
          </Stack>

          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="body2">Potential healing per trip</Typography>

            <Typography variant="subtitle2" color="success.main">
              {value.quantity * healing} HP
            </Typography>
          </Stack>

          {(selected?.available ?? 0) < value.quantity && (
            <Alert severity="warning">
              You do not have enough food for a full trip. Restocking will use
              the remaining supply.
            </Alert>
          )}
        </>
      )}
    </Stack>
  );
}

function FoodBackpackPreview({
  itemId,
  quantity,
  capacity,
}: {
  readonly itemId: string;
  readonly quantity: number;
  readonly capacity: number;
}) {
  const slots = Array.from({ length: capacity }, (_, index) => ({
    id: `food-preview-${index + 1}`,
    occupied: index < quantity,
  }));

  return (
    <Stack spacing={1}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(4, minmax(0, 1fr))",
            sm: "repeat(8, minmax(0, 1fr))",
          },
          gap: 0.75,
        }}
      >
        {slots.map((slot) => (
          <Box
            key={slot.id}
            sx={{
              aspectRatio: "1",
              display: "grid",
              placeItems: "center",
              border: 1,
              borderColor: slot.occupied ? "warning.main" : "divider",
              borderRadius: 1,
              bgcolor: "background.default",
            }}
          >
            {slot.occupied && <ItemIcon itemId={itemId} size={22} />}
          </Box>
        ))}
      </Box>

      <Stack direction="row" sx={{ justifyContent: "space-between" }}>
        <Typography variant="caption" color="textSecondary">
          {quantity} food slots
        </Typography>

        <Typography variant="caption" color="textSecondary">
          {capacity - quantity} loot slots
        </Typography>
      </Stack>
    </Stack>
  );
}
