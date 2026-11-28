import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { SkillDefinition } from "@runemark/domain";
import { LuCheck, LuLock } from "react-icons/lu";
import {
  type ActivityCatalogEntry,
  getActivityRequiredLevel,
} from "@/features/activities/activity-catalog";
import { ActivityIcon } from "@/features/activities/components/ActivityIcon";

interface Props {
  readonly skill: SkillDefinition;
  readonly level: number;
  readonly catalog: readonly ActivityCatalogEntry[];
}

export function SkillUnlocks({ skill, level, catalog }: Props) {
  const unlocks = catalog
    .filter(({ activity }) =>
      activity.requirements?.some(
        (requirement) => requirement.skillId === skill.id,
      ),
    )
    .map(({ activity }) => ({
      activity,
      requiredLevel: getActivityRequiredLevel(activity, skill.id),
    }))
    .sort(
      (first, second) =>
        first.requiredLevel - second.requiredLevel ||
        first.activity.name.localeCompare(second.activity.name),
    );

  if (unlocks.length === 0) {
    return (
      <Alert severity="info">
        No level-based activity unlocks are currently defined.
      </Alert>
    );
  }

  return (
    <Stack spacing={1}>
      {unlocks.map(({ activity, requiredLevel }) => {
        const reached = level >= requiredLevel;

        return (
          <Paper key={activity.id} variant="outlined" sx={{ p: 1.5 }}>
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Chip
                label={`Lv. ${requiredLevel}`}
                color={reached ? "success" : "default"}
                variant="outlined"
                size="small"
                sx={{ minWidth: 65 }}
              />

              <ActivityIcon activity={activity} size={28} />

              <Box sx={{ flex: 1 }}>
                <Typography variant="body2">{activity.name}</Typography>

                <Typography variant="caption" color="textSecondary">
                  {reached
                    ? "Required level reached"
                    : `Requires ${skill.name} level ${requiredLevel}`}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  color: reached ? "success.main" : "text.secondary",
                }}
              >
                {reached ? (
                  <LuCheck size={18} aria-hidden />
                ) : (
                  <LuLock size={18} aria-hidden />
                )}
              </Box>
            </Stack>
          </Paper>
        );
      })}
    </Stack>
  );
}
