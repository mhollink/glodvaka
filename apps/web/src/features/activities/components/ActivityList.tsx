import { gameContent } from "@glodvaka/content";
import { getCombatLevel } from "@glodvaka/domain";
import { getPlayerCombatStats } from "@glodvaka/engine";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import type { ActivitySource } from "@/analytics/events";
import {
  ContentInformationDialog,
  type ContentReference,
} from "@/features/content-information/ContentInformationDialog";
import { selectCharacter, selectSkills, useGameStore } from "@/game";
import {
  type ActivityCatalogEntry,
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
        {visibleEntries.map((entry) => (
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
