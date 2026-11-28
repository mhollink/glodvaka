import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import {
  countBankItem,
  countInventoryItem,
  type ItemId,
} from "@runemark/domain";
import { LuPackage } from "react-icons/lu";
import { useGameStore } from "@/game";
import { ItemIcon } from "./ItemIcon";

interface Props {
  readonly itemId: ItemId | null;
}

export function ItemDetails({ itemId }: Props) {
  const backpackQuantity = useGameStore((state) => {
    const backpack = state.game?.character.backpack;

    return backpack && itemId !== null
      ? countInventoryItem(backpack, itemId)
      : 0;
  });

  const bankQuantity = useGameStore((state) => {
    const bank = state.game?.bank;

    return bank && itemId !== null ? countBankItem(bank, itemId) : 0;
  });

  if (itemId === null) {
    return <EmptyItemDetails />;
  }

  const item = gameContent.items[itemId];

  if (!item) {
    return <EmptyItemDetails />;
  }

  return (
    <Paper
      component="section"
      aria-label="Item details"
      variant="outlined"
      sx={{ p: 2.5 }}
    >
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

          <Typography variant="h6" sx={{ textAlign: "center" }}>
            {item.name}
          </Typography>

          <Typography variant="caption" color="textSecondary">
            {item.stackable
              ? "Stackable in backpack"
              : "Non-stackable in backpack"}
          </Typography>
        </Stack>

        <Divider />

        <Stack spacing={1.5}>
          <QuantityRow label="Backpack" quantity={backpackQuantity} />

          <QuantityRow label="Bank" quantity={bankQuantity} />
        </Stack>
      </Stack>
    </Paper>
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
