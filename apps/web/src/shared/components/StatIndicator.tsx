import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

interface Props {
  readonly label: string;
  readonly icon: ReactNode;
  readonly value: number | undefined;
  readonly maximum?: number | undefined;
  readonly color?: "primary" | "error" | "warning" | "success";
}

export function StatIndicator({
  label,
  icon,
  value,
  maximum,
  color = "primary",
}: Props) {
  const hasMaximum = maximum !== undefined;
  const formattedValue = value?.toLocaleString() ?? "-";

  const displayValue = hasMaximum
    ? `${formattedValue}/${maximum.toLocaleString()}`
    : formattedValue;

  return (
    <Stack spacing={0.5} sx={{ minWidth: 0, alignItems: "center" }}>
      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            color: `${color}.main`,
            display: "flex",
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>

        <Typography
          variant="body2"
          title={`${label}: ${displayValue}`}
          noWrap
          sx={{
            fontWeight: 600,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {displayValue}
        </Typography>
      </Stack>
    </Stack>
  );
}
