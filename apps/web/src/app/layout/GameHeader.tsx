import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import {
  LuBackpack,
  LuCoins,
  LuHeart,
  LuMapPin,
  LuSettings,
} from "react-icons/lu";
import { Link } from "react-router";
import {
  selectBackpackCapacity,
  selectCoins,
  selectHitpoints,
  selectMaxHitpoints,
  selectNodeId,
  selectUsedBackpackSlots,
  useGameStore,
} from "@/game";
import { RunemarkLogo } from "@/shared/components/RunemarkLogo";
import { StatIndicator } from "@/shared/components/StatIndicator";

export function GameHeader() {
  return (
    <Box
      component="header"
      sx={{
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
        px: { xs: 1.5, md: 3 },
        py: 1.5,
        display: "grid",
        gridTemplateAreas: {
          xs: `
            "brand location settings"
            "stats stats stats"
          `,
          md: `"brand location stats settings"`,
        },
        gridTemplateColumns: {
          xs: "auto minmax(0, 1fr) auto",
          md: "auto minmax(0, 1fr) minmax(0, 380px) auto",
        },
        alignItems: "center",
        gap: { xs: 1.5, md: 3 },
      }}
    >
      <Brand />
      <CurrentLocation />
      <CharacterStatistics />

      <Tooltip title="Settings">
        <IconButton
          component={Link}
          to="/settings"
          aria-label="Settings"
          sx={{ gridArea: "settings" }}
        >
          <LuSettings size={22} />
        </IconButton>
      </Tooltip>
    </Box>
  );
}

function Brand() {
  return (
    <Stack
      component={Link}
      to="/skills"
      direction="row"
      spacing={1}
      aria-label="Runemark home"
      sx={{
        gridArea: "brand",
        alignItems: "center",
        color: "primary.main",
        textDecoration: "none",
      }}
    >
      <RunemarkLogo size={36} />

      <Typography
        variant="h6"
        color="textPrimary"
        sx={{
          letterSpacing: 2,
          display: { xs: "none", sm: "block" },
        }}
      >
        RUNEMARK
      </Typography>
    </Stack>
  );
}

function CurrentLocation() {
  const nodeId = useGameStore(selectNodeId);

  const node = nodeId
    ? (gameContent.locations[nodeId] ?? gameContent.sites[nodeId])
    : undefined;

  const region = node ? gameContent.regions[node.regionId] : undefined;

  return (
    <Stack
      component={Link}
      to={region ? `/world/${region.id}` : "/world"}
      direction="row"
      spacing={1}
      sx={{
        gridArea: "location",
        alignItems: "center",
        color: "text.primary",
        textDecoration: "none",
        minWidth: 0,
        "&:hover": {
          color: "primary.main",
        },
      }}
    >
      <Box
        sx={{
          color: "primary.main",
          display: "flex",
          flexShrink: 0,
        }}
      >
        <LuMapPin size={20} />
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" noWrap>
          {node?.name ?? "Unknown location"}
        </Typography>

        <Typography
          variant="caption"
          color="textSecondary"
          noWrap
          sx={{ display: "block" }}
        >
          {region?.name ?? "Unknown region"}
        </Typography>
      </Box>
    </Stack>
  );
}

function CharacterStatistics() {
  return (
    <Box
      sx={{
        gridArea: "stats",
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: { xs: 1.5, md: 2 },
      }}
    >
      <HitpointsIndicator />
      <BackpackIndicator />
      <CoinsIndicator />
    </Box>
  );
}

function HitpointsIndicator() {
  const hitpoints = useGameStore(selectHitpoints);
  const maximum = useGameStore(selectMaxHitpoints);

  return (
    <StatIndicator
      label="Hitpoints"
      icon={<LuHeart size={18} aria-hidden />}
      value={hitpoints}
      maximum={maximum}
      color="error"
    />
  );
}

function BackpackIndicator() {
  const usedSlots = useGameStore(selectUsedBackpackSlots);
  const capacity = useGameStore(selectBackpackCapacity);

  return (
    <Box
      component={Link}
      to="/inventory"
      aria-label="Open inventory"
      sx={{
        textDecoration: "none",
        color: "text.primary",
        minWidth: 0,
        borderRadius: 1,
        "&:hover": {
          bgcolor: "action.hover",
        },
      }}
    >
      <StatIndicator
        label="Backpack"
        icon={<LuBackpack size={18} aria-hidden />}
        value={usedSlots}
        maximum={capacity}
      />
    </Box>
  );
}

function CoinsIndicator() {
  const coins = useGameStore(selectCoins);

  return (
    <StatIndicator
      label="Coins"
      icon={<LuCoins size={18} aria-hidden />}
      value={coins}
      color="warning"
    />
  );
}
