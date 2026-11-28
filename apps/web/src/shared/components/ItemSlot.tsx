import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import type { ItemId, ItemQuantity } from "@runemark/domain";
import { ItemIcon } from "./ItemIcon";

interface Props {
  readonly item?: ItemQuantity | undefined;
  readonly selected?: boolean;
  readonly showQuantity?: boolean;
  readonly onSelect: (itemId: ItemId) => void;
}

const compactNumber = new Intl.NumberFormat(undefined, {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function ItemSlot({
  item,
  selected = false,
  showQuantity = false,
  onSelect,
}: Props) {
  if (!item) {
    return <EmptyItemSlot />;
  }

  const definition = gameContent.items[item.itemId];
  const name = definition?.name ?? item.itemId;
  const label = `${name} ×${item.quantity.toLocaleString()}`;

  return (
    <Tooltip title={label} arrow>
      <ButtonBase
        onClick={() => onSelect(item.itemId)}
        aria-label={label}
        aria-pressed={selected}
        sx={{
          position: "relative",
          aspectRatio: "1 / 1",
          width: "100%",
          minWidth: 0,
          border: 1,
          borderColor: selected ? "primary.main" : "divider",
          borderRadius: 1.5,
          bgcolor: selected ? "action.selected" : "background.paper",
          display: "grid",
          placeItems: "center",
          "&:hover": {
            bgcolor: "action.hover",
            borderColor: "primary.main",
          },
          "&.Mui-focusVisible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 2,
          },
        }}
      >
        <ItemIcon itemId={item.itemId} size={32} />

        {(showQuantity || item.quantity > 1) && (
          <Typography
            component="span"
            variant="caption"
            sx={{
              position: "absolute",
              right: 4,
              bottom: 2,
              maxWidth: "calc(100% - 8px)",
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {compactNumber.format(item.quantity)}
          </Typography>
        )}
      </ButtonBase>
    </Tooltip>
  );
}

function EmptyItemSlot() {
  return (
    <Box
      aria-hidden
      sx={{
        aspectRatio: "1 / 1",
        width: "100%",
        border: 1,
        borderColor: "divider",
        borderRadius: 1.5,
        bgcolor: "background.default",
      }}
    />
  );
}
