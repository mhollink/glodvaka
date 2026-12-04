import {
  levelForExperience,
  MAX_SKILL_LEVEL,
  type SkillDefinition,
} from "@glodvaka/domain";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { LuAward } from "react-icons/lu";
import {
  type ActivityCatalogEntry,
  getActivitiesForSkill,
} from "@/features/activities/activity-catalog";
import { ActivityList } from "@/features/activities/components/ActivityList";
import { selectSkillExperience, useGameStore } from "@/game";
import { SkillIcon } from "@/shared/components/SkillIcon";
import { SkillProgress } from "@/shared/components/SkillProgress";
import { SkillUnlocks } from "./SkillUnlocks";

interface Props {
  readonly skill: SkillDefinition;
  readonly catalog: readonly ActivityCatalogEntry[];
}

export function SkillOverview({ skill, catalog }: Props) {
  const experience = useGameStore(selectSkillExperience(skill.id)) ?? 0;

  const level = levelForExperience(experience);
  const mastered = level === MAX_SKILL_LEVEL;

  const [tab, setTab] = useState<"activities" | "unlocks">("activities");

  const entries = getActivitiesForSkill(catalog, skill);

  return (
    <Stack spacing={2}>
      <Paper
        variant="outlined"
        sx={{ p: 3, borderColor: mastered ? "primary.dark" : undefined }}
      >
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                bgcolor: "background.default",
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
              }}
            >
              <SkillIcon skillId={skill.id} size={36} />
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" component="h1">
                {skill.name}
              </Typography>

              <Typography color={mastered ? "primary.light" : "textSecondary"}>
                Level {level}
                {mastered ? " · Mastered" : ""}
              </Typography>
            </Box>
            {mastered && <LuAward size={28} color="#FFD085" aria-hidden />}
          </Stack>

          <SkillProgress
            experience={experience}
            color={skill.icon?.color}
            label={`${skill.name} level progress`}
            showDetails
          />
        </Stack>
      </Paper>

      <Tabs
        value={tab}
        onChange={(_, value) => setTab(value)}
        aria-label="Skill details"
        sx={{
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Tab
          value="activities"
          label="Activities"
          id="skill-activities-tab"
          aria-controls="skill-activities-panel"
        />

        <Tab
          value="unlocks"
          label="Unlocks"
          id="skill-unlocks-tab"
          aria-controls="skill-unlocks-panel"
        />
      </Tabs>

      {tab === "activities" ? (
        <Stack
          spacing={2}
          role="tabpanel"
          id="skill-activities-panel"
          aria-labelledby="skill-activities-tab"
        >
          {skill.category === "combat" && (
            <Alert severity="info">
              Select Controlled to train Attack, Aggressive to train Strength,
              or Defensive to train Defense. All combat styles also train
              Constitution.
            </Alert>
          )}

          <ActivityList entries={entries} source="skills" />
        </Stack>
      ) : (
        <Box
          role="tabpanel"
          id="skill-unlocks-panel"
          aria-labelledby="skill-unlocks-tab"
        >
          <SkillUnlocks skill={skill} level={level} />
        </Box>
      )}
    </Stack>
  );
}
