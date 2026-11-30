import type { SkillDefinition } from "@glodvaka/domain";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import List from "@mui/material/List";
import NativeSelect from "@mui/material/NativeSelect";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { LuChevronDown } from "react-icons/lu";
import { useNavigate } from "react-router";
import { skillCategories } from "../skill-categories";
import { SkillNavigationItem } from "./SkillNavigationItem";

interface Props {
  readonly selectedSkill: SkillDefinition;
}

export function SkillNavigation({ selectedSkill }: Props) {
  return (
    <>
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <MobileSkillNavigation selectedSkill={selectedSkill} />
      </Box>

      <Paper
        component="aside"
        aria-label="Skill navigation"
        variant="outlined"
        sx={{
          display: { xs: "none", md: "block" },
          overflow: "hidden",
        }}
      >
        <Typography variant="h6" sx={{ px: 2, py: 1.5 }}>
          Skills
        </Typography>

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

function MobileSkillNavigation({ selectedSkill }: Props) {
  const navigate = useNavigate();

  return (
    <FormControl fullWidth variant="standard">
      <InputLabel htmlFor="mobile-skill-select">Skill</InputLabel>

      <NativeSelect
        value={selectedSkill.id}
        inputProps={{ id: "mobile-skill-select" }}
        onChange={(event) => navigate(`/skills/${event.target.value}`)}
      >
        {skillCategories.map((category) => (
          <optgroup key={category.id} label={category.label}>
            {category.skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </optgroup>
        ))}
      </NativeSelect>
    </FormControl>
  );
}
