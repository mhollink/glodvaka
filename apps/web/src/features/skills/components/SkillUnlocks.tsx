import { gameContent } from "@glodvaka/content";
import type { SkillDefinition } from "@glodvaka/domain";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { LuCheck, LuInfo, LuLock } from "react-icons/lu";
import { ActivityIcon } from "@/features/activities/components/ActivityIcon";
import {
  ContentInformationDialog,
  type ContentReference,
} from "@/features/content-information/ContentInformationDialog";
import {
  getSkillUnlocks,
  getUnlockName,
} from "@/features/skills/skill-unlocks.ts";
import { ItemIcon } from "@/shared/components/ItemIcon.tsx";

interface Props {
  readonly skill: SkillDefinition;
  readonly level: number;
}

export function SkillUnlocks({ skill, level }: Props) {
  const [selectedInfo, setSelectedInfo] = useState<ContentReference | null>(
    null,
  );
  const unlocks = getSkillUnlocks(gameContent, skill.id);

  if (unlocks.length === 0) {
    return (
      <Alert severity="info">
        No level-based unlocks are currently defined.
      </Alert>
    );
  }

  return (
    <>
      <Stack spacing={1}>
        {unlocks.map((unlock) => {
          const { requiredLevel } = unlock;
          const reached = level >= requiredLevel;

          const name = getUnlockName(unlock);

          const id =
            unlock.kind === "activity" ? unlock.activity.id : unlock.item.id;

          return (
            <Paper
              key={`${unlock.kind}:${id}`}
              variant="outlined"
              sx={{ p: 1.5 }}
            >
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Chip
                  label={`Lv. ${requiredLevel}`}
                  color={reached ? "success" : "default"}
                  variant="outlined"
                  size="small"
                  sx={{ minWidth: 65 }}
                />

                {unlock.kind === "activity" ? (
                  <ActivityIcon activity={unlock.activity} size={28} />
                ) : (
                  <ItemIcon itemId={unlock.item.id} size={28} />
                )}

                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2">{name}</Typography>

                  <Typography variant="caption" color="textSecondary">
                    {reached
                      ? "Required level reached"
                      : `Requires ${skill.name} level ${requiredLevel}`}
                  </Typography>
                </Box>

                <Tooltip title={`View ${name} information`}>
                  <IconButton
                    size="small"
                    aria-label={`View information about ${name}`}
                    onClick={() =>
                      setSelectedInfo({
                        kind: unlock.kind,
                        id,
                      })
                    }
                  >
                    <LuInfo size={20} />
                  </IconButton>
                </Tooltip>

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
      {selectedInfo && (
        <ContentInformationDialog
          reference={selectedInfo}
          onClose={() => setSelectedInfo(null)}
        />
      )}
    </>
  );
}
