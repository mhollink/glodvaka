import { gameContent } from "@glodvaka/content";
import {
  type EquipmentDefinition,
  getUnmetSkillRequirements,
} from "@glodvaka/domain";
import { getToolSpeedMultiplier } from "@glodvaka/engine";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { selectSkills, useGameStore } from "@/game";
import { SkillIcon } from "./SkillIcon";

interface Props {
  readonly equipment: EquipmentDefinition;
}

const signedNumber = new Intl.NumberFormat(undefined, {
  signDisplay: "exceptZero",
  maximumFractionDigits: 2,
});

const signedPercentage = new Intl.NumberFormat(undefined, {
  style: "percent",
  signDisplay: "exceptZero",
  maximumFractionDigits: 1,
});

export function EquipmentBonuses({ equipment }: Props) {
  const skills = useGameStore(selectSkills);

  const unmet = getUnmetSkillRequirements(skills ?? {}, equipment.requirements);

  const bonuses = equipment.kind === "tool" ? undefined : equipment.bonuses;

  const rows = [
    {
      label: "Maximum hit",
      value: bonuses?.maxHit ?? 0,
    },
    {
      label: "Melee defense",
      value: bonuses?.defense?.melee ?? 0,
    },
    {
      label: "Ranged defense",
      value: bonuses?.defense?.ranged ?? 0,
    },
    {
      label: "Magic defense",
      value: bonuses?.defense?.magic ?? 0,
    },
  ].filter((row) => row.value !== 0);

  return (
    <Stack spacing={1}>
      {equipment.kind === "weapon" && (
        <>
          <Typography variant="body2">
            {equipment.hands === 2 ? "Two-handed" : "One-handed"}{" "}
            {equipment.attackType} weapon
          </Typography>

          <BonusRow
            label="Attack interval"
            value={`${equipment.attackIntervalMs / 1_000}s`}
            negative={false}
          ></BonusRow>
        </>
      )}

      {equipment.kind === "tool" && (
        <>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <SkillIcon skillId={equipment.skillId} size={20} />

            <Typography variant="body2">
              {gameContent.skills[equipment.skillId]?.name ?? equipment.skillId}{" "}
              tool
            </Typography>
          </Stack>

          <BonusRow
            label="Gathering speed"
            value={signedPercentage.format(
              getToolSpeedMultiplier(equipment.tier) - 1,
            )}
            negative={false}
          />
        </>
      )}

      {rows.map(({ label, value }) => (
        <BonusRow
          key={label}
          label={label}
          value={signedNumber.format(value)}
          negative={value < 0}
        />
      ))}

      {!!bonuses?.accuracy && (
        <BonusRow
          label="Accuracy"
          value={signedPercentage.format(bonuses.accuracy)}
          negative={bonuses.accuracy < 0}
        />
      )}

      {(equipment.requirements?.length ?? 0) > 0 && (
        <Typography variant="subtitle2" sx={{ pt: 1 }}>
          Requirements
        </Typography>
      )}

      {equipment.requirements?.map((requirement) => (
        <Stack
          key={requirement.skillId}
          direction="row"
          spacing={1}
          sx={{ alignItems: "center" }}
        >
          <SkillIcon skillId={requirement.skillId} size={18} />

          <Typography
            variant="body2"
            color={
              unmet.some((entry) => entry.skillId === requirement.skillId)
                ? "error.main"
                : "success.main"
            }
          >
            {gameContent.skills[requirement.skillId]?.name ??
              requirement.skillId}{" "}
            level {requirement.level}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

function BonusRow({
  label,
  value,
  negative,
}: {
  readonly label: string;
  readonly value: string;
  readonly negative: boolean;
}) {
  return (
    <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between" }}>
      <Typography variant="body2" color="textSecondary">
        {label}
      </Typography>

      <Typography
        variant="body2"
        color={negative ? "error.main" : "success.main"}
        sx={{ fontWeight: 600 }}
      >
        {value}
      </Typography>
    </Stack>
  );
}
