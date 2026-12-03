import { gameContent } from "@glodvaka/content";
import {
  type ActivityDefinition,
  getUnmetSkillRequirements,
  type ItemId,
  type ItemQuantity,
  type LootNode,
  type SkillProgress,
  type SkillRequirement,
  type WorldNodeDefinition,
} from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { type ReactNode, useState } from "react";
import { LuArrowLeft, LuCoins } from "react-icons/lu";
import { selectSkills, useGameStore } from "@/game";
import { EquipmentBonuses } from "@/shared/components/EquipmentBonuses";
import { ItemIcon } from "@/shared/components/ItemIcon";
import {
  getActivityLocations,
  getItemRelationships,
  getMonsterLocations,
} from "./content-relationships";
import {
  formatDropChance,
  formatDropQuantity,
  getCurrencyDropInformation,
  getLootDropInformation,
} from "./loot-discovery";

export type ContentReference = {
  readonly kind: "item" | "monster" | "activity" | "location";
  readonly id: string;
};

type Navigate = (reference: ContentReference) => void;

interface Props {
  readonly reference: ContentReference;
  readonly onClose: () => void;
}

/** A single reusable content browser with a navigation history within the dialog. */
export function ContentInformationDialog({ reference, onClose }: Props) {
  const [history, setHistory] = useState<readonly ContentReference[]>([
    reference,
  ]);
  const skills = useGameStore(selectSkills) ?? {};
  const current = history.at(-1) ?? reference;

  const navigate: Navigate = (next) => {
    setHistory((previous) => [...previous, next]);
  };

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-label="Content information"
    >
      <DialogTitle>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          {history.length > 1 && (
            <Button
              size="small"
              startIcon={<LuArrowLeft />}
              onClick={() => setHistory((previous) => previous.slice(0, -1))}
            >
              Back
            </Button>
          )}
          <span>{getReferenceTitle(current)}</span>
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        <ContentBody reference={current} skills={skills} navigate={navigate} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

function getReferenceTitle(reference: ContentReference): string {
  switch (reference.kind) {
    case "item":
      return gameContent.items[reference.id]?.name ?? reference.id;
    case "monster":
      return gameContent.monsters[reference.id]?.name ?? reference.id;
    case "activity":
      return gameContent.activities[reference.id]?.name ?? reference.id;
    case "location":
      return (
        gameContent.locations[reference.id]?.name ??
        gameContent.sites[reference.id]?.name ??
        reference.id
      );
  }
}

function ContentBody({
  reference,
  skills,
  navigate,
}: {
  readonly reference: ContentReference;
  readonly skills: SkillProgress;
  readonly navigate: Navigate;
}) {
  switch (reference.kind) {
    case "item":
      return (
        <ItemInformation
          itemId={reference.id}
          skills={skills}
          navigate={navigate}
        />
      );
    case "monster":
      return (
        <MonsterInformation monsterId={reference.id} navigate={navigate} />
      );
    case "activity":
      return (
        <ActivityInformation
          activityId={reference.id}
          skills={skills}
          navigate={navigate}
        />
      );
    case "location":
      return (
        <LocationInformation locationId={reference.id} navigate={navigate} />
      );
  }
}

function Section({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <Stack spacing={0.75}>
      <Typography variant="subtitle2">{title}</Typography>
      {children}
    </Stack>
  );
}

function ReferenceLink({
  kind,
  id,
  label,
  navigate,
}: {
  readonly kind: ContentReference["kind"];
  readonly id: string;
  readonly label: string;
  readonly navigate: Navigate;
}) {
  return (
    <Button
      size="small"
      variant="text"
      onClick={() => navigate({ kind, id })}
      sx={{
        alignSelf: "flex-start",
        textAlign: "left",
        textTransform: "none",
        minWidth: 0,
        p: 0,
      }}
    >
      {label}
    </Button>
  );
}

function LocationLinks({
  locations,
  navigate,
}: {
  readonly locations: readonly WorldNodeDefinition[];
  readonly navigate: Navigate;
}) {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
      {locations.map((location) => (
        <ReferenceLink
          key={location.id}
          kind="location"
          id={location.id}
          label={location.name}
          navigate={navigate}
        />
      ))}
    </Stack>
  );
}

function Requirements({
  requirements,
  skills,
}: {
  readonly requirements: readonly SkillRequirement[] | undefined;
  readonly skills: SkillProgress;
}) {
  if (!requirements?.length) return null;
  const unmet = getUnmetSkillRequirements(skills, requirements);
  return (
    <Section title="Requirements">
      {requirements.map((requirement) => (
        <Typography
          key={requirement.skillId}
          variant="body2"
          color={unmet.includes(requirement) ? "warning.main" : "textSecondary"}
        >
          {gameContent.skills[requirement.skillId]?.name ?? requirement.skillId}{" "}
          level {requirement.level}
          {unmet.includes(requirement) ? " (locked)" : ""}
        </Typography>
      ))}
    </Section>
  );
}

function DropList({
  loot,
  navigate,
}: {
  readonly loot: LootNode;
  readonly navigate: Navigate;
}) {
  const drops = getLootDropInformation(loot, gameContent);
  const coins = getCurrencyDropInformation(loot, gameContent);
  if (drops.length === 0 && !coins)
    return (
      <Typography variant="body2" color="textSecondary">
        No loot.
      </Typography>
    );
  return (
    <Stack spacing={1}>
      {coins && (
        <Stack direction="row" sx={{ alignItems: "center" }} spacing={1}>
          <LuCoins size={26} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2">Coins</Typography>
          </Box>
          <Typography variant="caption" color="textSecondary">
            {formatDropChance(coins.probability)} · {formatDropQuantity(coins)}
          </Typography>
        </Stack>
      )}
      {drops.map((drop) => (
        <Stack
          key={drop.itemId}
          direction="row"
          spacing={1}
          sx={{ alignItems: "center" }}
        >
          <ItemIcon itemId={drop.itemId} size={26} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <ReferenceLink
              kind="item"
              id={drop.itemId}
              label={gameContent.items[drop.itemId]?.name ?? drop.itemId}
              navigate={navigate}
            />
          </Box>
          <Typography variant="caption" color="textSecondary">
            {formatDropChance(drop.probability)} · {formatDropQuantity(drop)}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

function ItemQuantities({
  items,
  navigate,
}: {
  readonly items: readonly ItemQuantity[];
  readonly navigate: Navigate;
}) {
  return (
    <Stack spacing={0.5}>
      {items.map((item) => (
        <Stack
          key={item.itemId}
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
          }}
        >
          <ItemIcon itemId={item.itemId} size={24} />
          <Box sx={{ flex: 1 }}>
            <ReferenceLink
              kind="item"
              id={item.itemId}
              label={gameContent.items[item.itemId]?.name ?? item.itemId}
              navigate={navigate}
            />
          </Box>
          <Typography variant="body2">×{item.quantity}</Typography>
        </Stack>
      ))}
    </Stack>
  );
}

function ItemInformation({
  itemId,
  skills,
  navigate,
}: {
  readonly itemId: ItemId;
  readonly skills: SkillProgress;
  readonly navigate: Navigate;
}) {
  const item = gameContent.items[itemId];
  if (!item) return <Typography>Unknown item.</Typography>;
  const related = getItemRelationships(gameContent, itemId);

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <ItemIcon itemId={itemId} size={44} />
        <Box>
          <Typography variant="h6">{item.name}</Typography>
          {item.description && (
            <Typography variant="body2">{item.description}</Typography>
          )}
          <Typography variant="caption" color="textSecondary">
            {item.stackable ? "Stackable" : "Non-stackable"}
          </Typography>
        </Box>
      </Stack>

      {item.equipment && (
        <>
          <Divider />
          <Section title="Equipment">
            <Typography variant="body2">
              {item.equipment.kind} · {item.equipment.slot}
            </Typography>
            <EquipmentBonuses equipment={item.equipment} />
            <Requirements
              requirements={item.equipment.requirements}
              skills={skills}
            />
          </Section>
        </>
      )}

      {item.consumable?.kind === "food" && (
        <Section title="Consumable effect">
          <Typography variant="body2">
            Restores {item.consumable.heals} HP
          </Typography>
        </Section>
      )}

      <Divider />
      {related.gatheredFrom.length > 0 && (
        <Section title="Gathered from">
          {related.gatheredFrom.map((source) => (
            <Stack key={source.activity.id} spacing={0.25}>
              <ReferenceLink
                kind="activity"
                id={source.activity.id}
                label={`${source.activity.name} · ${formatDropChance(source.drop.probability)} · ${formatDropQuantity(source.drop)}`}
                navigate={navigate}
              />
            </Stack>
          ))}
        </Section>
      )}

      {related.droppedBy.length > 0 && (
        <Section title="Dropped by monsters">
          {related.droppedBy.map((source) => (
            <Stack key={source.monster.id} spacing={0.25}>
              <ReferenceLink
                kind="monster"
                id={source.monster.id}
                label={`${source.monster.name} · ${formatDropChance(source.drop.probability)} · ${formatDropQuantity(source.drop)}`}
                navigate={navigate}
              />
            </Stack>
          ))}
        </Section>
      )}
      {related.producedBy.length > 0 && (
        <Section title="Produced by">
          {related.producedBy.map((source) => (
            <Stack key={source.activity.id} spacing={0.25}>
              <ReferenceLink
                kind="activity"
                id={source.activity.id}
                label={`${source.activity.name} · ×${source.quantity}`}
                navigate={navigate}
              />
            </Stack>
          ))}
        </Section>
      )}

      {related.usedBy.length > 0 && (
        <Section title="Used in recipes">
          {related.usedBy.map((source) => (
            <Stack key={source.activity.id} spacing={0.25}>
              <ReferenceLink
                kind="activity"
                id={source.activity.id}
                label={`${source.activity.name} · ×${source.quantity} required`}
                navigate={navigate}
              />
            </Stack>
          ))}
        </Section>
      )}
    </Stack>
  );
}

function MonsterInformation({
  monsterId,
  navigate,
}: {
  readonly monsterId: string;
  readonly navigate: Navigate;
}) {
  const monster = gameContent.monsters[monsterId];
  if (!monster) return <Typography>Unknown monster.</Typography>;
  return (
    <Stack spacing={2}>
      <Typography variant="body2">
        {monster.combat.maxHitpoints} HP · Max hit {monster.combat.maxHit} ·
        Attack every {monster.combat.attackIntervalMs / 1000}s
      </Typography>
      <Section title="Found at">
        <LocationLinks
          locations={getMonsterLocations(gameContent, monsterId)}
          navigate={navigate}
        />
      </Section>
      <Divider />
      <Section title="Potential loot per kill">
        <DropList loot={monster.loot} navigate={navigate} />
      </Section>
    </Stack>
  );
}

function ActivityInformation({
  activityId,
  skills,
  navigate,
}: {
  readonly activityId: string;
  readonly skills: SkillProgress;
  readonly navigate: Navigate;
}) {
  const activity = gameContent.activities[activityId];
  if (!activity) return <Typography>Unknown activity.</Typography>;
  return (
    <Stack spacing={2}>
      <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
        {activity.kind}
      </Typography>
      <Requirements requirements={activity.requirements} skills={skills} />
      <Section title="Available at">
        <LocationLinks
          locations={getActivityLocations(gameContent, activity)}
          navigate={navigate}
        />
      </Section>
      {activity.kind !== "combat" && (
        <Typography variant="body2">
          {gameContent.skills[activity.skillId]?.name ?? activity.skillId}: +
          {activity.experiencePerAction} XP per {activity.durationMs / 1000}s
          action
        </Typography>
      )}
      {activity.kind === "gathering" && (
        <Section title="Potential rewards per action">
          <DropList loot={activity.rewards} navigate={navigate} />
        </Section>
      )}
      {activity.kind === "production" && (
        <>
          <Section title="Required materials per action">
            <ItemQuantities items={activity.inputs} navigate={navigate} />
          </Section>
          <Section title="Produced per action">
            <ItemQuantities items={activity.outputs} navigate={navigate} />
          </Section>
        </>
      )}
      {activity.kind === "combat" && (
        <Section title="Monsters">
          <ReferenceLink
            kind="monster"
            id={activity.monsterId}
            label={
              gameContent.monsters[activity.monsterId]?.name ??
              activity.monsterId
            }
            navigate={navigate}
          />
        </Section>
      )}
    </Stack>
  );
}

function LocationInformation({
  locationId,
  navigate,
}: {
  readonly locationId: string;
  readonly navigate: Navigate;
}) {
  const node =
    gameContent.locations[locationId] ?? gameContent.sites[locationId];
  if (!node) return <Typography>Unknown location.</Typography>;
  const location = gameContent.locations[locationId];
  const activities = Object.values(gameContent.activities).filter(
    (activity: ActivityDefinition) =>
      getActivityLocations(gameContent, activity).some(
        (candidate) => candidate.id === node.id,
      ),
  );
  return (
    <Stack spacing={2}>
      <Typography variant="body2" color="textSecondary">
        {gameContent.regions[node.regionId]?.name ?? node.regionId}
      </Typography>
      {location?.facilities?.length && (
        <Typography variant="body2">
          Facilities: {location.facilities.join(", ")}
        </Typography>
      )}
      <Section title="Activities">
        {activities.map((activity) => (
          <ReferenceLink
            key={activity.id}
            kind="activity"
            id={activity.id}
            label={activity.name}
            navigate={navigate}
          />
        ))}
      </Section>
    </Stack>
  );
}
