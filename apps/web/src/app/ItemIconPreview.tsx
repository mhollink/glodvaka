import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import { ItemIcon } from "@/shared/components/ItemIcon";

const items = Object.values(gameContent.items).sort((first, second) =>
  first.name.localeCompare(second.name),
);

export function ItemIconPreview() {
  return (
    <Stack spacing={2} sx={{ width: "100%", minWidth: 1000 }}>
      <Typography variant="h6">Item icon preview ({items.length})</Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(144px, 1fr))",
          gap: 1,
        }}
      >
        {items.map((item) => (
          <Tooltip
            key={item.id}
            title={`${item.name} (${item.icon?.name ?? "fallback"})`}
          >
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                minHeight: 100,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              <ItemIcon itemId={item.id} size={32} />

              <Typography variant="caption" sx={{ textAlign: "center" }}>
                {item.name}
              </Typography>
            </Paper>
          </Tooltip>
        ))}
      </Box>
    </Stack>
  );
}
