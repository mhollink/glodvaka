import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { type SubmitEvent, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { getAuthErrorMessage } from "../auth-error";
import { useAuth } from "../use-auth";

interface Props {
  readonly mode: "login" | "register";
}

export function AuthForm({ mode }: Props) {
  const auth = useAuth();
  const navigate = useNavigate();

  const registering = mode === "register";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function execute(operation: () => Promise<void>) {
    setError(null);
    setSubmitting(true);

    try {
      await operation();
      navigate("/settings", { replace: true });
    } catch (exception) {
      setError(getAuthErrorMessage(exception));
    } finally {
      setSubmitting(false);
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (registering && password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }

    void execute(() =>
      registering
        ? auth.register(email.trim(), password)
        : auth.signIn(email.trim(), password),
    );
  }

  return (
    <Stack spacing={2}>
      {error && <Alert severity="error">{error}</Alert>}

      <Button
        variant="outlined"
        startIcon={<FcGoogle />}
        disabled={submitting || auth.initializing}
        onClick={() => void execute(auth.signInWithGoogle)}
        fullWidth
      >
        Continue with Google
      </Button>

      <Divider>or use email</Divider>

      <Stack component="form" spacing={2} onSubmit={submit}>
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={submitting}
          required
          fullWidth
        />

        <TextField
          label="Password"
          type="password"
          autoComplete={registering ? "new-password" : "current-password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={submitting}
          required
          fullWidth
        />

        {registering && (
          <TextField
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            disabled={submitting}
            required
            fullWidth
          />
        )}

        {!registering && (
          <Button component={Link} to="/reset-password" size="small">
            Forgot your password?
          </Button>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={submitting || auth.initializing}
          fullWidth
        >
          {submitting
            ? "Please wait..."
            : registering
              ? "Create account"
              : "Sign in"}
        </Button>
      </Stack>

      <Divider />

      <Button component={Link} to={registering ? "/login" : "/register"}>
        {registering
          ? "Already have an account? Sign in"
          : "Don't have an account? Register"}
      </Button>

      <Button component={Link} to="/settings" color="inherit">
        Return to game
      </Button>
    </Stack>
  );
}
