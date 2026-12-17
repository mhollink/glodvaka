import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { type SubmitEvent, useState } from "react";
import { Link } from "react-router";
import { getAuthErrorMessage } from "../auth-error";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../use-auth";

export function ResetPasswordPage() {
  const auth = useAuth();

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setError(null);

    try {
      await auth.resetPassword(email.trim());
      setSubmitted(true);
    } catch (exception) {
      setError(getAuthErrorMessage(exception));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      description="Enter the email address associated with your account."
    >
      {submitted ? (
        <Alert severity="success">
          If an account exists for this email address, you will receive a
          password reset email.
        </Alert>
      ) : (
        <Stack component="form" spacing={2} onSubmit={submit}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Email address"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            fullWidth
          />

          <Button type="submit" variant="contained" disabled={submitting}>
            Send password reset email
          </Button>
        </Stack>
      )}

      <Button component={Link} to="/login">
        Return to sign in
      </Button>
    </AuthLayout>
  );
}
