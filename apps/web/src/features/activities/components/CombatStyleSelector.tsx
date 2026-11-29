import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import {
  COMBAT_STYLES,
  type CombatStyle,
  combatStyleDefinitions,
} from "@runemark/domain";
import { getPlayerCombatStats } from "@runemark/engine";
import { CombatStatRows } from "@/features/equipment/components/CharacterCombatStats";
import { selectCharacter, useGameStore } from "@/game";
import { SkillIcon } from "@/shared/components/SkillIcon";

interface Props {
  readonly value: CombatStyle;
  readonly monsterId: string;
  readonly onChange: (style: CombatStyle) => void;
}

const modifierLabels = {
  accuracy: "accuracy",
  maxHit: "maximum hit",
  defense: "defense",
} as const;

export function CombatStyleSelector({ value, monsterId, onChange }: Props) {
  const character = useGameStore(selectCharacter);

  if (!character) return null;

  const selectedStyle = combatStyleDefinitions[value];
  const monster = gameContent.monsters[monsterId];

  const baseStats = getPlayerCombatStats(character, gameContent.items);

  const effectiveStats = getPlayerCombatStats(
    character,
    gameContent.items,
    value,
  );

  return (
    <Stack spacing={2.5}>
      <Divider />

      <Stack spacing={0.5}>
        <Typography variant="subtitle2">Combat style</Typography>

        <Typography variant="caption" color="textSecondary">
          Choose how your character fights and which combat skill to train.
        </Typography>
      </Stack>

      <Box
        role="group"
        aria-label="Combat style"
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 1,
        }}
      >
        {COMBAT_STYLES.map((style) => {
          const definition = combatStyleDefinitions[style];

          const selected = value === style;

          const percentage = Math.round((definition.multiplier - 1) * 100);

          const skillName =
            gameContent.skills[definition.skillId]?.name ?? definition.skillId;

          return (
            <ButtonBase
              key={style}
              aria-pressed={selected}
              onClick={() => onChange(style)}
              sx={{
                minWidth: 0,
                minHeight: 128,
                p: 1.5,
                border: 1,
                borderRadius: 2,
                borderColor: selected ? "primary.main" : "divider",
                bgcolor: selected ? "action.selected" : "background.default",
                "&:hover": {
                  bgcolor: "action.hover",
                  borderColor: "primary.main",
                },
                "&.Mui-focusVisible": {
                  outline: "2px solid",
                  outlineColor: "primary.main",
                },
              }}
            >
              <Stack spacing={1} sx={{ alignItems: "center" }}>
                <SkillIcon skillId={definition.skillId} size={28} />

                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {definition.name}
                </Typography>

                <Typography
                  variant="caption"
                  color="success.main"
                  sx={{ textAlign: "center" }}
                >
                  +{percentage}% {modifierLabels[definition.modifier]}
                </Typography>

                <Typography variant="caption" color="textSecondary">
                  {skillName} XP
                </Typography>
              </Stack>
            </ButtonBase>
          );
        })}
      </Box>

      <Stack spacing={1.5}>
        <Typography variant="subtitle2">Effective combat statistics</Typography>

        <CombatStatRows stats={baseStats} comparison={effectiveStats} />
      </Stack>

      {monster && (
        <Stack
          spacing={1.5}
          sx={{
            p: 2,
            bgcolor: "background.default",
            borderRadius: 2,
          }}
        >
          <Typography variant="subtitle2">Experience per kill</Typography>

          <ExperienceReward
            skillId={selectedStyle.skillId}
            experience={monster.combat.maxHitpoints * 3}
          />

          <ExperienceReward
            skillId="constitution"
            experience={monster.combat.maxHitpoints}
          />
        </Stack>
      )}
    </Stack>
  );
}

function ExperienceReward({
  skillId,
  experience,
}: {
  readonly skillId: string;
  readonly experience: number;
}) {
  const skill = gameContent.skills[skillId];

  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
      <SkillIcon skillId={skillId} size={22} />

      <Typography variant="body2" sx={{ flex: 1 }}>
        {skill?.name ?? skillId}
      </Typography>

      <Typography variant="body2" color="success.main" sx={{ fontWeight: 600 }}>
        +{experience.toLocaleString()} XP
      </Typography>
    </Stack>
  );
}
