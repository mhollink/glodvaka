import { gameContent } from "@glodvaka/content";
import {
  type CombatStyle,
  countBankItem,
  countInventoryItem,
  DEFAULT_COMBAT_STYLE,
  type CombatFoodConfiguration as FoodConfiguration,
  getUnmetSkillRequirements,
  type ItemQuantity,
} from "@glodvaka/domain";
import { getCombatFoodCapacity, guaranteedDrops } from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import type { ActivitySource } from "@/analytics/events";
import { CombatStyleSelector } from "@/features/activities/components/CombatStyleSelector.tsx";
import {
  selectBackpack,
  selectBackpackCapacity,
  selectBank,
  selectDispatch,
  selectHasActiveOperation,
  selectMaxHitpoints,
  selectNodeId,
  selectSkills,
  useGameStore,
} from "@/game";
import { ItemIcon } from "@/shared/components/ItemIcon";
import {
  type ActivityCatalogEntry,
  getDefaultActivityNodeId,
} from "../activity-catalog";
import { ActivityIcon } from "./ActivityIcon";
import { CombatFoodConfiguration } from "./CombatFoodConfiguration";

interface Props {
  readonly source?: ActivitySource;
  readonly entry: ActivityCatalogEntry;
  readonly onClose: () => void;
}

export function ActivityConfigurationDialog({
  entry,
  source = "unknown",
  onClose,
}: Props) {
  const { activity, nodes } = entry;

  const dispatch = useGameStore(selectDispatch);
  const hasActiveActivity = useGameStore(selectHasActiveOperation);
  const currentNodeId = useGameStore(selectNodeId);
  const skills = useGameStore(selectSkills);
  const backpackCapacity = useGameStore(selectBackpackCapacity) ?? 0;
  const maxHitpoints = useGameStore(selectMaxHitpoints) ?? 1;

  const [food, setFood] = useState<FoodConfiguration>();
  const [combatStyle, setCombatStyle] =
    useState<CombatStyle>(DEFAULT_COMBAT_STYLE);

  const [nodeId, setNodeId] = useState(() =>
    getDefaultActivityNodeId(gameContent, nodes, currentNodeId),
  );

  const alreadyRunning = useGameStore((state) => {
    const session = state.game?.activeActivity;

    return (
      session?.status === "running" &&
      session.activityId === activity.id &&
      session.nodeId === nodeId
    );
  });

  const unmet = getUnmetSkillRequirements(skills ?? {}, activity.requirements);

  const foodCapacity =
    activity.kind === "combat"
      ? getCombatFoodCapacity(gameContent, activity, backpackCapacity)
      : 0;

  const validFood =
    food === undefined ||
    (activity.kind === "combat" &&
      food.quantity >= 1 &&
      food.quantity <= foodCapacity &&
      food.autoEatThreshold >= 1 &&
      food.autoEatThreshold < maxHitpoints);

  const canStart =
    skills !== undefined &&
    unmet.length === 0 &&
    nodes.some((node) => node.id === nodeId) &&
    validFood &&
    !alreadyRunning;

  function handleStart() {
    if (!canStart) return;

    dispatch(
      {
        type: "START_ACTIVITY",
        nodeId,
        activityId: activity.id,

        ...(activity.kind === "combat"
          ? {
              combatStyle,
              ...(food ? { food } : {}),
            }
          : {}),
      },
      source,
    );

    onClose();
  }

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="activity-dialog-title"
    >
      <DialogTitle id="activity-dialog-title">
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <ActivityIcon activity={activity} />
          <span>{activity.name}</span>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3}>
          <TextField
            select
            fullWidth
            label="Activity location"
            value={nodeId}
            disabled={nodes.length === 1}
            onChange={(event) => setNodeId(event.target.value)}
          >
            {nodes.map((node) => (
              <MenuItem key={node.id} value={node.id}>
                {node.name} ·{" "}
                {gameContent.regions[node.regionId]?.name ?? node.regionId}
              </MenuItem>
            ))}
          </TextField>

          {activity.kind !== "combat" && (
            <Stack direction="row" spacing={3}>
              <Stack spacing={0.5}>
                <Typography variant="caption" color="textSecondary">
                  Action duration
                </Typography>

                <Typography variant="h6">
                  {activity.durationMs / 1_000}s
                </Typography>
              </Stack>

              <Stack spacing={0.5}>
                <Typography variant="caption" color="textSecondary">
                  Experience per action
                </Typography>

                <Typography variant="h6" color="success.main">
                  {activity.experiencePerAction} XP
                </Typography>
              </Stack>
            </Stack>
          )}

          {activity.kind === "gathering" && (
            <RewardList
              title="Guaranteed rewards"
              items={guaranteedDrops(activity.rewards, gameContent)}
            />
          )}

          {activity.kind === "production" && (
            <>
              <RequiredMaterials items={activity.inputs} />

              <RewardList
                title="Produces per action"
                items={activity.outputs}
              />
            </>
          )}

          {activity.kind === "combat" && (
            <>
              <CombatDetails monsterId={activity.monsterId} />

              <CombatStyleSelector
                value={combatStyle}
                monsterId={activity.monsterId}
                onChange={setCombatStyle}
              />

              <CombatFoodConfiguration
                value={food}
                maxQuantity={foodCapacity}
                onChange={setFood}
              />
            </>
          )}

          {unmet.length > 0 && (
            <Alert severity="warning">
              You do not meet the skill requirements.
            </Alert>
          )}

          {alreadyRunning ? (
            <Alert severity="info">
              You are already performing this activity here.
            </Alert>
          ) : hasActiveActivity ? (
            <Alert severity="warning">
              Starting this activity will replace your current activity.
            </Alert>
          ) : (
            <Alert severity="info">
              Travel and banking are handled automatically.
            </Alert>
          )}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>

        <Button variant="contained" disabled={!canStart} onClick={handleStart}>
          Start activity
        </Button>
      </DialogActions>
    </Dialog>
  );
}

interface ItemListProps {
  readonly items: readonly ItemQuantity[];
}

function RewardList({
  title,
  items,
}: ItemListProps & { readonly title: string }) {
  if (items.length === 0) return null;

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">{title}</Typography>

      {groupItemQuantities(items).map((item) => (
        <Stack
          key={`${item.itemId}`}
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center" }}
        >
          <ItemIcon itemId={item.itemId} />

          <Typography variant="body2" sx={{ flex: 1 }}>
            {gameContent.items[item.itemId]?.name ?? item.itemId}
          </Typography>

          <Typography variant="body2">×{item.quantity}</Typography>
        </Stack>
      ))}
    </Stack>
  );
}

function RequiredMaterials({ items }: ItemListProps) {
  const backpack = useGameStore(selectBackpack);
  const bank = useGameStore(selectBank);

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">Required materials per action</Typography>

      {groupItemQuantities(items).map((item) => {
        const carried = backpack
          ? countInventoryItem(backpack, item.itemId)
          : 0;

        const stored = bank ? countBankItem(bank, item.itemId) : 0;

        const sufficient = carried + stored >= item.quantity;

        return (
          <Stack
            key={`${item.itemId}`}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center" }}
          >
            <ItemIcon itemId={item.itemId} />

            <Stack spacing={0} sx={{ flex: 1 }}>
              <Typography variant="body2">
                {gameContent.items[item.itemId]?.name ?? item.itemId}
              </Typography>

              <Typography variant="caption" color="textSecondary">
                Backpack: {carried.toLocaleString()}
                {" · "}
                Bank: {stored.toLocaleString()}
              </Typography>
            </Stack>

            <Typography
              variant="body2"
              color={sufficient ? "textPrimary" : "warning.main"}
            >
              ×{item.quantity}
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}

function CombatDetails({ monsterId }: { readonly monsterId: string }) {
  const monster = gameContent.monsters[monsterId];

  if (!monster) return null;

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">{monster.name}</Typography>

      <Typography variant="body2" color="textSecondary">
        Hitpoints: {monster.combat.maxHitpoints}
      </Typography>

      <Typography variant="body2" color="textSecondary">
        Maximum hit: {monster.combat.maxHit}
      </Typography>

      <Typography variant="body2" color="textSecondary">
        Attack interval: {monster.combat.attackIntervalMs / 1_000}s
      </Typography>

      <RewardList
        title="Guaranteed loot"
        items={guaranteedDrops(monster.loot, gameContent)}
      />
    </Stack>
  );
}

function groupItemQuantities(
  items: readonly ItemQuantity[],
): readonly ItemQuantity[] {
  const quantities = new Map<string, number>();

  for (const { itemId, quantity } of items) {
    quantities.set(itemId, (quantities.get(itemId) ?? 0) + quantity);
  }

  return Array.from(quantities, ([itemId, quantity]) => ({ itemId, quantity }));
}
