import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PropsWithChildren } from "react";
import { GlodvakaLogo } from "@/shared/components/GlodvakaLogo";

type Props = PropsWithChildren<{
  readonly title: string;
  readonly description: string;
}>;

export function AuthLayout({ title, description, children }: Props) {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        bgcolor: "background.default",
        p: 2,
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          width: "100%",
          maxWidth: 420,
          p: { xs: 3, sm: 4 },
        }}
      >
        <Stack spacing={3}>
          <Stack spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ color: "primary" }}>
              <GlodvakaLogo size={72} />
            </Box>

            <Typography variant="h5" component="h1">
              {title}
            </Typography>

            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ textAlign: "center" }}
            >
              {description}
            </Typography>
          </Stack>

          {children}
        </Stack>
      </Paper>
    </Box>
  );
}
