import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Link } from "react-router";
import { getAuthErrorMessage } from "../auth-error";
import { useAuth } from "../use-auth";

export function AccountSettings() {
  const auth = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function execute(
    operation: () => Promise<void>,
    successMessage?: string,
  ) {
    setBusy(true);
    setError(null);
    setMessage(null);

    try {
      await operation();
      setMessage(successMessage ?? null);
    } catch (exception) {
      setError(getAuthErrorMessage(exception));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h6">Account</Typography>

          {error && <Alert severity="error">{error}</Alert>}
          {message && <Alert severity="success">{message}</Alert>}

          {auth.initializing ? (
            <Typography color="text.secondary">
              Checking account status...
            </Typography>
          ) : auth.user ? (
            <>
              <Typography variant="subtitle1">
                {auth.user.displayName ?? auth.user.email}
              </Typography>

              {auth.user.displayName && (
                <Typography color="text.secondary">
                  {auth.user.email}
                </Typography>
              )}

              <Chip
                label={
                  auth.user.emailVerified
                    ? "Email verified"
                    : "Email not verified"
                }
                color={auth.user.emailVerified ? "success" : "warning"}
                sx={{ alignSelf: "flex-start" }}
                size="small"
              />

              {!auth.user.emailVerified && (
                <>
                  <Alert severity="info">
                    Verify your email address to help protect your account.
                  </Alert>

                  <Button
                    variant="outlined"
                    disabled={busy}
                    onClick={() =>
                      void execute(
                        auth.resendVerificationEmail,
                        "Verification email sent.",
                      )
                    }
                  >
                    Resend verification email
                  </Button>

                  <Button
                    disabled={busy}
                    onClick={() => void execute(auth.refreshUser)}
                  >
                    Refresh verification status
                  </Button>
                </>
              )}

              <Button
                variant="outlined"
                color="error"
                disabled={busy}
                onClick={() => void execute(auth.signOut)}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Typography variant="body2" color="text.secondary">
                Create an optional GLÓÐVAKA account to protect your progression
                and continue playing across multiple devices.
              </Typography>

              <Button component={Link} to="/login" variant="contained">
                Sign in
              </Button>

              <Button component={Link} to="/register" variant="outlined">
                Create account
              </Button>

              <Typography variant="caption" color="text.secondary">
                You can continue playing without an account.
              </Typography>
            </>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
