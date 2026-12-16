import { gameContent } from "@glodvaka/content";
import { getCombatLevel } from "@glodvaka/domain";
import { getPlayerCombatStats } from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import { useState } from "react";
import type { ActivitySource } from "@/analytics/events";
import {
  ContentInformationDialog,
  type ContentReference,
} from "@/features/content-information/ContentInformationDialog";
import {
  selectBank,
  selectCharacter,
  selectSkills,
  useGameStore,
} from "@/game";
import {
  type ActivityCatalogEntry,
  getActivitiesWithMaterials,
  getVisibleActivities,
} from "../activity-catalog";
import { ActivityCard } from "./ActivityCard";
import { ActivityConfigurationDialog } from "./ActivityConfigurationDialog";

interface Props {
  readonly source?: ActivitySource;
  readonly entries: readonly ActivityCatalogEntry[];
}

export function ActivityList({ entries, source = "unknown" }: Props) {
  const skills = useGameStore(selectSkills);
  const character = useGameStore(selectCharacter);
  const bank = useGameStore(selectBank);
  const [hideMissingMaterials, setHideMissingMaterials] = useState(false);

  const activeActivityId = useGameStore((state) => {
    const activity = state.game?.activeActivity;
    return activity?.status === "running" ? activity.activityId : undefined;
  });

  const activeNodeId = useGameStore((state) => {
    const activity = state.game?.activeActivity;
    return activity?.status === "running" ? activity.nodeId : undefined;
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedInfo, setSelectedInfo] = useState<ContentReference | null>(
    null,
  );

  if (!skills) return null;

  const playerCombatLevel = character
    ? getCombatLevel(getPlayerCombatStats(character, gameContent.items))
    : 0;

  const visibleEntries = getVisibleActivities(entries, skills);
  const hasProduction = visibleEntries.some(
    ({ activity }) => activity.kind === "production",
  );
  const filteredEntries = hideMissingMaterials
    ? getActivitiesWithMaterials(
        visibleEntries,
        character?.backpack,
        bank,
        activeActivityId,
      )
    : visibleEntries;
  const selected = visibleEntries.find(
    (entry) => entry.activity.id === selectedId,
  );

  if (visibleEntries.length === 0) {
    return (
      <Alert severity="info">
        {source === "skills"
          ? "No activities available yet. Check the Unlocks tab for level requirements."
          : "No activities are currently available at this location."}
      </Alert>
    );
  }

  return (
    <>
      <Stack spacing={1.5}>
        {hasProduction && (
          <FormControlLabel
            control={
              <Switch
                checked={hideMissingMaterials}
                onChange={(_, checked) => setHideMissingMaterials(checked)}
              />
            }
            label="Hide activities with missing materials"
          />
        )}
        {filteredEntries.length === 0 && (
          <Alert severity="info">
            No activities with sufficient materials available.
          </Alert>
        )}
        {filteredEntries.map((entry) => (
          <ActivityCard
            key={entry.activity.id}
            entry={entry}
            skills={skills}
            playerCombatLevel={playerCombatLevel}
            equipment={character?.equipment ?? {}}
            active={
              activeActivityId === entry.activity.id &&
              entry.nodes.some((node) => node.id === activeNodeId)
            }
            onInfo={() => {
              if (entry.activity.kind === "combat") {
                setSelectedInfo({
                  kind: "monster",
                  id: entry.activity.monsterId,
                });
              } else {
                setSelectedInfo({ kind: "activity", id: entry.activity.id });
              }
            }}
            onConfigure={() => setSelectedId(entry.activity.id)}
          />
        ))}
      </Stack>

      {selected && (
        <ActivityConfigurationDialog
          key={selected.activity.id}
          entry={selected}
          source={source}
          onClose={() => setSelectedId(null)}
        />
      )}
      {selectedInfo && (
        <ContentInformationDialog
          key={`${selectedInfo.kind}:${selectedInfo.id}`}
          reference={selectedInfo}
          onClose={() => setSelectedInfo(null)}
        />
      )}
    </>
  );
}
