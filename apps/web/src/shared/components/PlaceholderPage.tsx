import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  readonly title: string;
  readonly description: string;
}>;

export function PlaceholderPage({ title, description, children }: Props) {
  return (
    <Stack spacing={3}>
      <Stack spacing={0.5}>
        <Typography variant="h5" component="h1">
          {title}
        </Typography>

        <Typography color="textSecondary">{description}</Typography>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3 }}>
        {children ?? (
          <Typography color="textSecondary">
            This feature is currently in development.
          </Typography>
        )}
      </Paper>
    </Stack>
  );
}
