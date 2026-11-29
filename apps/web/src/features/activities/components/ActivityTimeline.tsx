import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import type { ActivityStage } from "../activity-timeline";

interface Props {
  readonly stages: readonly ActivityStage[];
  readonly combat: boolean;
}

export function ActivityTimeline({ stages, combat }: Props) {
  return (
    <Box
      component="ol"
      aria-label="Activity stages"
      sx={{
        display: "flex",
        gap: 0.5,
        listStyle: "none",
        m: 0,
        p: 0,
        overflowX: "auto",
      }}
    >
      {stages.map((stage, index) => (
        <Box
          key={stage.id}
          component="li"
          aria-current={stage.active ? "step" : undefined}
          sx={(theme) => {
            const color =
              stage.id === "working"
                ? combat
                  ? theme.palette.error.main
                  : theme.palette.success.main
                : theme.palette.primary.main;

            const shape =
              index === 0
                ? "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)"
                : "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)";

            return {
              flex: "1 0 104px",
              minWidth: 0,
              p: "1px",
              clipPath: shape,
              bgcolor: stage.active ? color : theme.palette.divider,
              display: "flex",
            };
          }}
        >
          <Stack
            spacing={0.25}
            sx={(theme) => {
              const color =
                stage.id === "working"
                  ? combat
                    ? theme.palette.error.main
                    : theme.palette.success.main
                  : theme.palette.primary.main;

              return {
                flex: 1,
                minWidth: 0,
                minHeight: 58,
                justifyContent: "center",
                textAlign: "center",
                pl: index === 0 ? 1 : 2,
                pr: 2,
                py: 1,
                clipPath:
                  index === 0
                    ? "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)"
                    : "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)",
                bgcolor: stage.active
                  ? alpha(color, 0.2)
                  : theme.palette.background.default,
                backgroundColor: stage.active
                  ? `color-mix(in srgb, ${color} 20%, ${theme.palette.background.paper})`
                  : theme.palette.background.default,
              };
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: stage.active ? "text.primary" : "text.secondary",
              }}
            >
              {stage.title}
            </Typography>

            <Typography
              variant="caption"
              color="textSecondary"
              title={stage.description}
              sx={{
                lineHeight: 1.3,
                overflowWrap: "anywhere",
              }}
            >
              {stage.description}
            </Typography>
          </Stack>
        </Box>
      ))}
    </Box>
  );
}
