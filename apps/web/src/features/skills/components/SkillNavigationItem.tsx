import Box from "@mui/material/Box";
import ListItemButton from "@mui/material/ListItemButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { levelForExperience, type SkillDefinition } from "@runemark/domain";
import { Link } from "react-router";
import { selectSkillExperience, useGameStore } from "@/game";
import { SkillIcon } from "@/shared/components/SkillIcon";
import { SkillProgress } from "@/shared/components/SkillProgress";

interface Props {
  readonly skill: SkillDefinition;
  readonly selected: boolean;
}

export function SkillNavigationItem({ skill, selected }: Props) {
  const experience = useGameStore(selectSkillExperience(skill.id)) ?? 0;

  const level = levelForExperience(experience);

  return (
    <ListItemButton
      component={Link}
      to={`/skills/${skill.id}`}
      selected={selected}
      aria-current={selected ? "page" : undefined}
      sx={{
        borderRadius: 1,
        px: 1.5,
        py: 1.25,
        "&.Mui-selected": {
          bgcolor: "action.selected",
        },
      }}
    >
      <Stack spacing={0.75} sx={{ width: "100%" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box sx={{ display: "flex", flexShrink: 0 }}>
            <SkillIcon skillId={skill.id} size={20} />
          </Box>

          <Typography variant="body2" noWrap sx={{ flex: 1 }}>
            {skill.name}
          </Typography>

          <Typography
            variant="body2"
            sx={{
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
