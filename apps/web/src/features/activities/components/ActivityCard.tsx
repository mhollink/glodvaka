import { gameContent } from "@glodvaka/content";
import {
  getUnmetSkillRequirements,
  type SkillProgress,
} from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuChevronRight, LuLock } from "react-icons/lu";
import { getCombatDifficulty } from "@/features/activities/combat-difficulty.ts";
import type { ActivityCatalogEntry } from "../activity-catalog";
import { ActivityIcon } from "./ActivityIcon";

interface Props {
  readonly entry: ActivityCatalogEntry;
  readonly skills: SkillProgress;
  readonly playerCombatLevel: number;
  readonly active: boolean;
  readonly onInfo: () => void;
  readonly onConfigure: () => void;
}

const difficultyColors = {
  easy: "success",
  moderate: "warning",
  hard: "error",
} as const;

export function ActivityCard({
  entry,
  skills,
  playerCombatLevel,
  active,
  onInfo,
  onConfigure,
}: Props) {
  const { activity, nodes } = entry;

  const unmet = getUnmetSkillRequirements(skills, activity.requirements);

  const locked = unmet.length > 0;
  const unavailable = nodes.length === 0;
  const disabled = locked || unavailable;

  const locationLabel =
    nodes.length === 0
      ? "No activity locations"
      : nodes.length === 1
        ? nodes[0]?.name
        : `${nodes.length} available locations`;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderColor: active ? "success.main" : "divider",
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 52,
              height: 52,
              bgcolor: "background.default",
              borderRadius: 1.5,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              color: "error.main",
            }}
          >
            <ActivityIcon activity={activity} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {activity.name}
              </Typography>

              {entry.combatLevel !== undefined && (
                <Chip
                  label={`Level ${entry.combatLevel}`}
                  color={
                    difficultyColors[
                      getCombatDifficulty(playerCombatLevel, entry.combatLevel)
                    ]
                  }
                  variant="outlined"
                  size="small"
                />
              )}
            </Stack>

            <Typography variant="caption" color="textSecondary">
              {locationLabel}
            </Typography>
          </Box>

          {active && (
            <Chip
              label="Active"
              color="success"
              variant="outlined"
              size="small"
            />
          )}
        </Stack>

        <ActivityStatistics entry={entry} />

        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Box sx={{ flex: 1 }}>
            {(activity.requirements ?? []).map((requirement) => {
              const isMet = !unmet.includes(requirement);

              return (
                <Typography
                  key={requirement.skillId}
                  variant="caption"
                  color={isMet ? "textSecondary" : "warning.main"}
                  sx={{ display: "block" }}
                >
                  {gameContent.skills[requirement.skillId]?.name ??
                    requirement.skillId}{" "}
                  level {requirement.level}
                </Typography>
              );
            })}
          </Box>

          <Button size="small" variant="text" onClick={onInfo}>
            {activity.kind === "combat" ? "Loot & info" : "Information"}
          </Button>

          <Button
            size="small"
            variant="outlined"
            disabled={disabled}
            endIcon={
              locked ? <LuLock size={16} /> : <LuChevronRight size={16} />
            }
            onClick={onConfigure}
          >
            {locked ? "Locked" : unavailable ? "Unavailable" : "Configure"}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

function ActivityStatistics({
  entry,
}: {
  readonly entry: ActivityCatalogEntry;
}) {
  const { activity } = entry;

  if (activity.kind === "combat") {
    const monster = gameContent.monsters[activity.monsterId];

    return (
      <Typography variant="body2" color="textSecondary">
        {monster
          ? `${monster.combat.maxHitpoints} HP · Max hit ${monster.combat.maxHit}`
          : "Combat activity"}
      </Typography>
    );
  }

  return (
    <Stack direction="row" spacing={2}>
      <Typography variant="body2" color="textSecondary">
        {activity.durationMs / 1_000}s per action
      </Typography>

      <Typography variant="body2" color="success.main">
        +{activity.experiencePerAction} XP
      </Typography>
    </Stack>
  );
}
