import { gameContent } from "@glodvaka/content";
import { MAX_SKILL_LEVEL, type SkillDefinition } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useId } from "react";
import { LuX } from "react-icons/lu";
import { selectTotalSkillLevel, useGameStore } from "@/game";
import { skillCategories } from "../skill-categories";
import { SkillNavigationItem } from "./SkillNavigationItem";

interface Props {
  readonly open: boolean;
  readonly selectedSkill: SkillDefinition;
  readonly onClose: () => void;
}

const maximumTotalLevel =
  Object.keys(gameContent.skills).length * MAX_SKILL_LEVEL;

export function SkillSelectionDrawer({ open, selectedSkill, onClose }: Props) {
  const titleId = useId();
  const totalLevel = useGameStore(selectTotalSkillLevel) ?? 0;
  const progress = (totalLevel / maximumTotalLevel) * 100;

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          role: "dialog",
          "aria-modal": true,
          "aria-labelledby": titleId,
          sx: {
            maxHeight: "85dvh",
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            pb: "env(safe-area-inset-bottom, 0px)",
          },
        },
      }}
    >
      <Stack sx={{ p: 2 }} spacing={2}>
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography id={titleId} variant="h6" component="h2">
            Skills
          </Typography>

          <IconButton onClick={onClose} aria-label="Close skill selection">
            <LuX />
          </IconButton>
        </Stack>

        <Stack spacing={1}>
          <Stack
            direction="row"
            sx={{
              alignItems: "baseline",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="body2" color="textSecondary">
              Total level
            </Typography>

            <Typography
              variant="h6"
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {totalLevel.toLocaleString()}
              <Typography
                component="span"
                variant="body2"
                color="textSecondary"
              >
                {" / "}
                {maximumTotalLevel.toLocaleString()}
              </Typography>
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={progress}
            aria-label="Total skill level progression"
            sx={{ height: 6, borderRadius: 1 }}
          />
        </Stack>
      </Stack>

      <Divider />

      <Stack
        spacing={2}
        sx={{
          p: 2,
          overflowY: "auto",
          minHeight: 0,
        }}
      >
        {skillCategories.map((category) => (
          <Stack key={category.id} spacing={1}>
            <Typography
              variant="overline"
              color="textSecondary"
              sx={{ fontWeight: 600 }}
            >
              {category.label}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 1,
              }}
            >
              {category.skills.map((skill) => (
                <SkillNavigationItem
                  key={skill.id}
                  skill={skill}
                  selected={skill.id === selectedSkill.id}
                  compact
                  onSelect={onClose}
                />
              ))}
            </Box>
          </Stack>
        ))}
      </Stack>
    </Drawer>
  );
}
