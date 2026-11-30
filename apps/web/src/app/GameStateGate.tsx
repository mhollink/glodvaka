import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PropsWithChildren } from "react";
import { selectGameStatus, selectRuntimeError, useGameStore } from "@/game";
import { GlodvakaLogo } from "@/shared/components/GlodvakaLogo";

type Props = PropsWithChildren<{
  readonly onReset: () => Promise<void>;
}>;

export function GameStateGate({ children, onReset }: Props) {
  const status = useGameStore(selectGameStatus);
  const runtimeError = useGameStore(selectRuntimeError);

  if (status === "loading") {
    return (
      <CenteredScreen>
        <Box sx={{ color: "primary.main" }}>
          <GlodvakaLogo size={96} />
        </Box>

        <CircularProgress size={24} />

        <Typography color="textSecondary">Loading your adventure...</Typography>
      </CenteredScreen>
    );
  }

  if (status === "error") {
    return (
      <CenteredScreen>
        <Typography variant="h5">Unable to load Glodvaka</Typography>

        <Alert severity="error">{runtimeError}</Alert>

        <Button variant="contained" onClick={() => window.location.reload()}>
          Reload game
        </Button>

        <Button
          color="error"
          onClick={() => {
            if (window.confirm("Replace your existing save with a new game?")) {
              void onReset();
            }
          }}
        >
          Start a new game
        </Button>
      </CenteredScreen>
    );
  }

  return <>{children}</>;
}

function CenteredScreen({ children }: PropsWithChildren) {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        p: 3,
      }}
    >
      <Stack
        spacing={3}
        sx={{
          alignItems: "center",
          textAlign: "center",
          maxWidth: 480,
        }}
      >
        {children}
      </Stack>
    </Box>
  );
}
