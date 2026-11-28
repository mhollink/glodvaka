import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { gameContent } from "@runemark/content";
import type { LocationFacility, WorldNodeDefinition } from "@runemark/domain";
import type { IconType } from "react-icons";
import {
  LuAnvil,
  LuFlame,
  LuHammer,
  LuLandmark,
  LuLayers,
  LuLogs,
  LuShovel,
  LuWheat,
} from "react-icons/lu";
import type { ActivityCatalogEntry } from "@/features/activities/activity-catalog";
import { ActivityList } from "@/features/activities/components/ActivityList";
import { getNodeConnections, type RegionalNode } from "../world-model";

interface Props {
  readonly node: RegionalNode;
  readonly currentNodeId: string | undefined;
  readonly entries: readonly ActivityCatalogEntry[];
  readonly canStartActivities: boolean;
  readonly onSelectNode: (node: WorldNodeDefinition) => void;
}

interface FacilityPresentation {
  readonly label: string;
  readonly icon: IconType;
}

const facilityPresentation: Readonly<
  Record<LocationFacility, FacilityPresentation>
> = {
  bank: { label: "Bank", icon: LuLandmark },
  hearth: { label: "Hearth", icon: LuFlame },
  forge: { label: "Forge", icon: LuAnvil },
  sawmill: { label: "Sawmill", icon: LuLogs },
  mill: { label: "Mill", icon: LuWheat },
  workshop: { label: "Workshop", icon: LuHammer },
  tannery: { label: "Tannery", icon: LuShovel },
  loom: { label: "Loom", icon: LuLayers },
};

export function WorldNodeDetails({
  node,
  currentNodeId,
  entries,
  canStartActivities,
  onSelectNode,
}: Props) {
  const facilities = gameContent.locations[node.id]?.facilities ?? [];

  const connections = getNodeConnections(gameContent, node.id);

  const region = gameContent.regions[node.regionId];

  return (
    <Stack spacing={2}>
      <Paper variant="outlined" sx={{ p: 2.5 }}>
        <Stack spacing={2}>
          <Stack
            direction="row"
            useFlexGap
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Box>
              <Typography variant="h5" component="h2">
                {node.name}
              </Typography>

              <Typography variant="body2" color="textSecondary">
                {node.kind === "settlement" ? "Settlement" : "Activity site"}
                {" · "}
                {region?.name ?? node.regionId}
              </Typography>
            </Box>

            {node.id === currentNodeId && (
              <Chip
                label="Current location"
                color="primary"
                variant="outlined"
                size="small"
              />
            )}
          </Stack>

          {facilities.length > 0 && (
            <>
              <Divider />
              <Facilities facilities={facilities} />
            </>
          )}

          <Divider />

          <Typography variant="subtitle2">Connected routes</Typography>

          {connections.length === 0 ? (
            <Typography variant="body2" color="textSecondary">
              No connected routes.
            </Typography>
          ) : (
            <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1 }}>
              {connections.map(({ route, destination }) => (
                <Chip
                  key={route.id}
                  label={`${destination.name} · ${route.durationMs / 1_000}s`}
                  variant="outlined"
                  clickable
                  onClick={() => onSelectNode(destination)}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </Paper>

      <Typography variant="h6" component="h2">
        Available activities
      </Typography>

      {!canStartActivities ? (
        <Alert severity="info">
          Starting activities in other regions is not available yet.
        </Alert>
      ) : entries.length === 0 ? (
        <Alert severity="info">
          No activities are currently available at this location.
        </Alert>
      ) : (
        <ActivityList key={node.id} entries={entries} />
      )}
    </Stack>
  );
}

function Facilities({
  facilities,
}: {
  readonly facilities: readonly LocationFacility[];
}) {
  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">Facilities</Typography>

      <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1 }}>
        {facilities.map((facility) => {
          const presentation = facilityPresentation[facility];
          const Icon = presentation.icon;

          return (
            <Chip
              key={facility}
              label={presentation.label}
              icon={<Icon size={16} aria-hidden />}
              variant="outlined"
            />
          );
        })}
      </Stack>
    </Stack>
  );
}
