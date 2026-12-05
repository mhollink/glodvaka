import {
  levelForExperience,
  MAX_SKILL_LEVEL,
  type SkillDefinition,
} from "@glodvaka/domain";
import Box from "@mui/material/Box";
import ListItemButton from "@mui/material/ListItemButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuAward } from "react-icons/lu";
import { Link } from "react-router";
import { selectSkillExperience, useGameStore } from "@/game";
import { SkillIcon } from "@/shared/components/SkillIcon";
import { SkillProgress } from "@/shared/components/SkillProgress";

interface Props {
  readonly skill: SkillDefinition;
  readonly selected: boolean;
  readonly compact?: boolean;
  readonly onSelect?: () => void;
}

export function SkillNavigationItem({
  skill,
  selected,
  compact = false,
  onSelect,
}: Props) {
  const experience = useGameStore(selectSkillExperience(skill.id)) ?? 0;

  const level = levelForExperience(experience);
  const mastered = level === MAX_SKILL_LEVEL;

  return (
    <ListItemButton
      component={Link}
      to={`/skills/${skill.id}`}
      selected={selected}
      onClick={onSelect}
      aria-current={selected ? "page" : undefined}
      sx={{
        borderRadius: 1,
        border: "1px solid",
        borderColor: mastered
          ? "primary.dark"
          : compact
            ? "divider"
            : "transparent",
        bgcolor: compact ? "background.paper" : undefined,
        px: compact ? 1 : 1.5,
        py: 1.25,
        minWidth: 0,
        "&.Mui-selected": {
          bgcolor: "action.selected",
          borderColor: compact ? "primary.main" : undefined,
        },
      }}
    >
      <Stack spacing={0.75} sx={{ width: "100%" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box sx={{ display: "flex", flexShrink: 0 }}>
            <SkillIcon skillId={skill.id} size={20} />
          </Box>

          <Typography
            variant="body2"
            noWrap
            sx={{ flex: 1, color: mastered ? "primary.light" : undefined }}
          >
            {skill.name}
          </Typography>

          {mastered && <LuAward aria-label="Mastered" color="#FFD085" />}
          <Typography
            variant="body2"
            sx={{
              color: mastered ? "primary.light" : undefined,
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {level}
          </Typography>
        </Stack>

        <SkillProgress
          experience={experience}
          color={skill.icon?.color}
          label={`${skill.name} level progress`}
        />
      </Stack>
    </ListItemButton>
  );
}
