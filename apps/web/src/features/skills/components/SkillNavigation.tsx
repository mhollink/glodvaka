import type { SkillDefinition } from "@glodvaka/domain";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import List from "@mui/material/List";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import type { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { LuChevronDown } from "react-icons/lu";
import { SkillStatistics } from "@/features/skills/components/SkillStatistics.tsx";
import { skillCategories } from "../skill-categories";
import { MobileSkillNavigation } from "./MobileSkillNavigation";
import { SkillNavigationItem } from "./SkillNavigationItem";

interface Props {
  readonly selectedSkill: SkillDefinition;
}

export function SkillNavigation({ selectedSkill }: Props) {
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("md"),
  );

  return (
    <>
      {isMobile && <MobileSkillNavigation selectedSkill={selectedSkill} />}

      <Paper
        component="aside"
        aria-label="Skill navigation"
        variant="outlined"
        sx={{
          display: { xs: "none", md: "block" },
          overflow: "hidden",
        }}
      >
        <Stack spacing={2} sx={{ px: 2, py: 1.5 }}>
          <Typography variant="h6">Skills</Typography>

          <SkillStatistics compact />
        </Stack>

        {skillCategories.map((category) => (
          <Accordion
            key={`${selectedSkill.category}:${category.id}`}
            defaultExpanded={selectedSkill.category === category.id}
            disableGutters
            square
            elevation={0}
          >
            <AccordionSummary
              expandIcon={<LuChevronDown size={18} />}
              aria-controls={`skills-${category.id}-content`}
              id={`skills-${category.id}-heading`}
            >
              <Typography
                variant="overline"
                color="textSecondary"
                sx={{ lineHeight: 1.5, fontWeight: 600 }}
              >
                {category.label}
              </Typography>
            </AccordionSummary>

            <AccordionDetails sx={{ px: 1, pt: 0, pb: 1 }}>
              <List disablePadding>
                {category.skills.map((skill) => (
                  <SkillNavigationItem
                    key={skill.id}
                    skill={skill}
                    selected={skill.id === selectedSkill.id}
                  />
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Paper>
    </>
  );
}
