import Box from "@mui/material/Box";
import { Outlet } from "react-router";
import { SaveRecoveryDialog } from "@/app/layout/SaveRecoveryAlert.tsx";
import { ActiveActivity } from "@/features/activities/components/ActiveActivity";
import { DeathRecoveryDialog } from "@/features/activities/components/DeathRecoveryDialog.tsx";
import { OfflineProgressDialog } from "@/features/offline-progress/OfflineProgressDialog.tsx";
import { GettingStartedCard } from "@/features/quests/components/GettingStartedCard";
import { GameHeader } from "./GameHeader";
import { GameNavigation } from "./GameNavigation";
import { GameNotifications } from "./GameNotifications";

export function GameLayout() {
  return (
    <Box
      sx={{
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        bgcolor: "background.default",
      }}
    >
      <Box sx={{ order: 0, flexShrink: 0 }}>
        <GameHeader />
      </Box>

      <Box
        sx={{
          order: { xs: 3, md: 1 },
          flexShrink: 0,
        }}
      >
        <GameNavigation />
      </Box>

      <Box
        sx={{
          order: 2,
          flexShrink: 0,
          px: { xs: 1, md: 3 },
          py: { xs: 1, md: 2 },
        }}
      >
        <Box sx={{ maxWidth: 1440, px: { xs: 1.5, md: 3 }, mx: "auto" }}>
          <ActiveActivity />
        </Box>
      </Box>

      <Box
        component="main"
        sx={{
          order: { xs: 1, md: 3 },
          flex: 1,
          minHeight: 0,
          minWidth: 0,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <Box
          sx={{
            maxWidth: 1440,
            mx: "auto",
            px: { xs: 1.5, md: 3 },
            py: 2,
          }}
        >
          <GameNotifications />
          <SaveRecoveryDialog />
          <GettingStartedCard />
          <Outlet />
        </Box>
      </Box>
      <OfflineProgressDialog />
      <DeathRecoveryDialog />
    </Box>
  );
}
