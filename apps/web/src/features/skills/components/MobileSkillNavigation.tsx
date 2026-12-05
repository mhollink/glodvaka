import type { SkillDefinition } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { selectSkillLevel, useGameStore } from "@/game";
import { SkillIcon } from "@/shared/components/SkillIcon";
import { SkillSelectionDrawer } from "./SkillSelectionDrawer";

interface Props {
  readonly selectedSkill: SkillDefinition;
}

export function MobileSkillNavigation({ selectedSkill }: Props) {
  const [open, setOpen] = useState(false);
  const level = useGameStore(selectSkillLevel(selectedSkill.id));

  return (
    <>
      <ButtonBase
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        sx={{
          width: "100%",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 1,
          bgcolor: "background.paper",
          p: 1.5,
          textAlign: "left",
          "&:hover": {
            bgcolor: "action.hover",
          },
          "&.Mui-focusVisible": {
            outline: "2px solid",
            outlineColor: "primary.main",
          },
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ width: "100%", alignItems: "center" }}
        >
          <SkillIcon skillId={selectedSkill.id} size={28} />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="caption" color="textSecondary">
              Browse skills
            </Typography>

            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {selectedSkill.name}
            </Typography>
          </Box>

          <Typography
            variant="body2"
            color="primary.light"
            sx={{
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums",
              whiteSpace: "nowrap",
            }}
          >
            Lv. {level ?? 1}
          </Typography>

          <LuChevronDown size={20} />
        </Stack>
      </ButtonBase>

      <SkillSelectionDrawer
        open={open}
        selectedSkill={selectedSkill}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
