import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { LuHeart, LuSkull } from "react-icons/lu";
import { ItemIcon } from "@/shared/components/ItemIcon";
import type {
  CombatEncounterPresentation,
  CombatFoodPresentation,
} from "../combat-encounter-presentation";
import { AttackProgress, CombatantPanel } from "./CombatantPanel";

interface Props {
  readonly encounter: CombatEncounterPresentation;
  readonly expanded: boolean;
}

export function CombatEncounter({ encounter, expanded }: Props) {
  const theme = useTheme();
  const { player, monster, food, styleName, preparing } = encounter;

  if (!expanded) {
    return (
      <Stack spacing={1.5}>
        <Stack
          direction="row"
          useFlexGap
          sx={{
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <LuHeart color={theme.palette.success.main} size={18} />

            <Typography variant="body2">
              {player.hitpoints} / {player.stats.maxHitpoints} HP
            </Typography>
          </Stack>

          {food && (
            <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
              <ItemIcon itemId={food.itemId} size={18} />

              <Typography variant="body2">{food.quantity} food</Typography>
            </Stack>
          )}

          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <LuSkull color={theme.palette.error.main} size={18} />

            <Typography variant="body2">
              {monster.hitpoints} / {monster.stats.maxHitpoints} HP
            </Typography>
          </Stack>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 2,
          }}
        >
          <AttackProgress
            timer={player.attack}
            label="Player attack timer"
            color="primary"
          />

          <AttackProgress
            timer={monster.attack}
            label="Monster attack timer"
            color="error"
          />
        </Box>
      </Stack>
    );
  }

  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2">
        {preparing ? "Next encounter" : "Active encounter"}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
          },
          gap: 1.5,
          alignItems: "start",
        }}
      >
        <CombatantPanel
          combatant={player}
          kind="player"
          subtitle={`${styleName} · ${player.stats.attackType}`}
          {...(food
            ? {
                autoEatThreshold: food.autoEatThreshold,
              }
            : {})}
        >
          <FoodStatus food={food} />
        </CombatantPanel>

        <CombatantPanel
          combatant={monster}
          kind="monster"
          subtitle={`${monster.stats.attackType} combat`}
        />
      </Box>
    </Stack>
  );
}

function FoodStatus({
  food,
}: {
  readonly food: CombatFoodPresentation | null;
}) {
  if (!food) {
    return (
      <Typography variant="caption" color="textSecondary">
        No food configured.
      </Typography>
    );
  }

  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
      <ItemIcon itemId={food.itemId} size={32} />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2">{food.name}</Typography>

        <Typography variant="caption" color="textSecondary">
          Restores {food.heals} HP
        </Typography>
      </Box>

      <Typography
        variant="subtitle2"
        color={
          food.quantity === 0
            ? "error.main"
            : food.quantity <= 2
              ? "warning.main"
              : "textPrimary"
        }
      >
        {food.quantity} / {food.targetQuantity}
      </Typography>
    </Stack>
  );
}
