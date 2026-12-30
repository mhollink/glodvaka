import { gameContent } from "@glodvaka/content";
import type { ItemId } from "@glodvaka/domain";
import { MenuItem } from "@mui/material";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";
import { LuLandmark, LuSearch } from "react-icons/lu";
import { useScreenView } from "@/analytics/use-screen-view";
import {
  isBankSortMode,
  loadBankSortMode,
  saveBankSortMode,
} from "@/features/bank/bank-preferences.ts";
import { selectBank, useGameStore } from "@/game";
import { ItemDetails } from "@/shared/components/ItemDetails";
import { ItemSlot } from "@/shared/components/ItemSlot";
import { type BankSortMode, getBankEntries } from "./bank-entries";

export function BankPage() {
  useScreenView("bank");
  const bank = useGameStore(selectBank);
  const [selectedItemId, setSelectedItemId] = useState<ItemId | null>(null);
  const [sortMode, setSortMode] = useState<BankSortMode>(loadBankSortMode);
  const [query, setQuery] = useState("");

  const entries = useMemo(
    () =>
      bank ? getBankEntries(bank, gameContent.items, query, sortMode) : [],
    [bank, query, sortMode],
  );

  function handleSortModeChange(value: string) {
    if (!isBankSortMode(value)) return;

    setSortMode(value);
    saveBankSortMode(value);
  }

  if (!bank) return null;

  const uniqueItems = Object.keys(bank.items).length;
  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Box sx={{ color: "primary.main", display: "flex" }}>
          <LuLandmark size={32} aria-hidden />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" component="h1">
            Bank
          </Typography>

          <Typography variant="body2" color="textSecondary">
            Your stored items and resources.
          </Typography>
        </Box>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) 280px",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <Paper variant="outlined" sx={{ p: 2 }}>
          <Stack spacing={2}>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="h6">Storage</Typography>

              <Typography variant="body2" color="textSecondary">
                {uniqueItems} unique items
              </Typography>
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <TextField
                fullWidth
                size="small"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search items..."
                slotProps={{
                  htmlInput: {
                    "aria-label": "Search bank items",
                  },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LuSearch size={18} />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <TextField
                select
                size="small"
                label="Sort by"
                value={sortMode}
                onChange={(event) => handleSortModeChange(event.target.value)}
                sx={{
                  width: { xs: "100%", sm: 160 },
                  flexShrink: 0,
                }}
              >
                <MenuItem value="type">Item Type</MenuItem>
                <MenuItem value="tier">Item Tier</MenuItem>
                <MenuItem value="name">Name (A–Z)</MenuItem>
              </TextField>
            </Stack>

            {entries.length === 0 ? (
              <EmptyBank hasItems={uniqueItems > 0} />
            ) : (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(64px, 1fr))",
                  gap: 1,
                }}
              >
                {entries.map((item) => (
                  <ItemSlot
                    key={item.itemId}
                    item={item}
                    selected={item.itemId === selectedItemId}
                    showQuantity
                    onSelect={setSelectedItemId}
                  />
                ))}
              </Box>
            )}

            <Typography variant="caption" color="textSecondary">
              Showing {entries.length} of {uniqueItems} item types
            </Typography>
          </Stack>
        </Paper>

        <ItemDetails
          itemId={selectedItemId}
          source="bank"
          onClose={() => setSelectedItemId(null)}
        />
      </Box>
    </Stack>
  );
}

function EmptyBank({ hasItems }: { readonly hasItems: boolean }) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        alignItems: "center",
        textAlign: "center",
        py: 6,
      }}
    >
      <Box sx={{ color: "text.secondary" }}>
        <LuLandmark size={40} aria-hidden />
      </Box>

      <Typography variant="subtitle2">
        {hasItems ? "No matching items" : "Your bank is empty"}
      </Typography>

      <Typography variant="body2" color="textSecondary">
        {hasItems
          ? "Try a different search term."
          : "Gathered resources will appear here after banking."}
      </Typography>
    </Stack>
  );
}
