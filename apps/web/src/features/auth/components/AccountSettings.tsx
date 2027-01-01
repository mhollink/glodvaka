import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { MdPersonOutline } from "react-icons/md";
import { Link } from "react-router";
import { AccountMembershipSettings } from "@/features/account/components/AccountMembershipSettings";
import { CloudSaveSettings } from "@/features/cloud-save/components/CloudSaveSettings";
import { getPatreonCallbackFeedback } from "@/features/patreon/patreon-callback";
import { usePatreonCallback } from "@/features/patreon/use-patreon-callback";
import { getAuthErrorMessage } from "../auth-error";
import { useAuth } from "../use-auth";

export function AccountSettings() {
  const auth = useAuth();
  const patreonCallback = usePatreonCallback();

  const signedOutFeedback =
    !auth.initializing && !auth.user && patreonCallback.result
      ? getPatreonCallbackFeedback(patreonCallback.result, "signed-out")
      : null;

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
          <Typography variant="h6" component="h2">
            Account &amp; cloud saves
          </Typography>

          {error && <Alert severity="error">{error}</Alert>}
          {message && <Alert severity="success">{message}</Alert>}
          {signedOutFeedback && (
            <Alert
              severity={signedOutFeedback.severity}
              onClose={patreonCallback.dismiss}
            >
              {signedOutFeedback.message}
            </Alert>
          )}

          {auth.initializing ? (
            <Typography color="textSecondary">
              Checking account status...
            </Typography>
          ) : auth.user ? (
            <>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  alignItems: { xs: "stretch", sm: "center" },
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ flex: 1, minWidth: 0, alignItems: "center" }}
                >
                  <Avatar>
                    <MdPersonOutline />
                  </Avatar>
                  <Stack sx={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <Typography variant="subtitle1">
                      {auth.user.displayName ?? auth.user.email}
                    </Typography>
                    {auth.user.displayName && (
                      <Typography variant="body2" color="textSecondary">
                        {auth.user.email}
                      </Typography>
                    )}
                  </Stack>
                </Stack>

                <Stack
                  direction="row"
                  sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                  spacing={1}
                >
                  <Chip
                    label={
                      auth.user.emailVerified
                        ? "Email verified"
                        : "Email not verified"
                    }
                    color={auth.user.emailVerified ? "success" : "warning"}
                    variant="outlined"
                    size="small"
                  />
                  <Button
                    size="small"
                    color="error"
                    disabled={busy}
                    onClick={() => void execute(auth.signOut)}
                    sx={{ flexShrink: 0 }}
                  >
                    Sign out
                  </Button>
                </Stack>
              </Stack>

              {!auth.user.emailVerified && (
                <>
                  <Alert severity="info">
                    Verify your email address to enable cloud synchronization.
                  </Alert>

                  <Stack
                    direction="row"
                    useFlexGap
                    sx={{
                      flexWrap: "wrap",
                      justifyContent: "flex-end",
                    }}
                    spacing={1}
                  >
                    <Button
                      size="small"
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
                      size="small"
                      disabled={busy}
                      onClick={() => void execute(auth.refreshUser)}
                    >
                      Refresh verification status
                    </Button>
                  </Stack>
                </>
              )}

              <Divider />
              <CloudSaveSettings key={`save-${auth.user.uid}`} />
              <Divider />
              <AccountMembershipSettings
                key={`membership-${auth.user.uid}`}
                user={auth.user}
                callbackResult={patreonCallback.result}
                onDismissCallback={patreonCallback.dismiss}
              />
            </>
          ) : (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{
                alignItems: { xs: "stretch", sm: "center" },
              }}
              spacing={2}
            >
              <Stack sx={{ flex: 1 }}>
                <Typography variant="subtitle1">Playing locally</Typography>
                <Typography variant="body2" color="textSecondary">
                  Create an optional GLÓÐVAKA account to protect your
                  progression and continue playing across multiple devices.
                </Typography>
              </Stack>

              <Stack
                direction="row"
                sx={{ justifyContent: "flex-end" }}
                spacing={1}
              >
                <Button
                  component={Link}
                  to="/register"
                  variant="outlined"
                  size="small"
                >
                  Create account
                </Button>
                <Button
                  component={Link}
                  to="/login"
                  variant="contained"
                  size="small"
                >
                  Sign in
                </Button>
              </Stack>
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
