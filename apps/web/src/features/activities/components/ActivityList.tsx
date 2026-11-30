import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import type { ActivitySource } from "@/analytics/events";
import { selectSkills, useGameStore } from "@/game";
import type { ActivityCatalogEntry } from "../activity-catalog";
import { ActivityCard } from "./ActivityCard";
import { ActivityConfigurationDialog } from "./ActivityConfigurationDialog";

interface Props {
  readonly source?: ActivitySource;
  readonly entries: readonly ActivityCatalogEntry[];
}

export function ActivityList({ entries, source = "unknown" }: Props) {
  const skills = useGameStore(selectSkills);

  const activeActivityId = useGameStore((state) => {
    const activity = state.game?.activeActivity;

    return activity?.status === "running" ? activity.activityId : undefined;
  });

  const activeNodeId = useGameStore((state) => {
    const activity = state.game?.activeActivity;

    return activity?.status === "running" ? activity.nodeId : undefined;
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = entries.find((entry) => entry.activity.id === selectedId);

  if (!skills) return null;

  if (entries.length === 0) {
    return (
      <Alert severity="info">
        No activities are currently defined for this skill.
      </Alert>
    );
  }

  return (
    <>
      <Stack spacing={1.5}>
        {entries.map((entry) => (
          <ActivityCard
            key={entry.activity.id}
            entry={entry}
            skills={skills}
            active={
              activeActivityId === entry.activity.id &&
              entry.nodes.some((node) => node.id === activeNodeId)
            }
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
    </>
  );
}
